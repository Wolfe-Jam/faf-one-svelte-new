/**
 * 📧 Email Subscribe Endpoint
 *
 * Saves the sign-up in our own list and emails the person a link to confirm it (/news/<id>);
 * team@ hears once they have. If the list or that email fails, team@ is told straight away
 * and the person gets a short reply, so no sign-up is lost. Formspree is backup only.
 *
 * Same spine as contact: RESEND_API_KEY + team@faf.one inbox.
 */

import type { RequestHandler } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$app/env/private';
import { sendAutoReply, sendNewsLink } from '#lib/emails/auto-reply.js';
import { allowPost, escapeHtml } from '#lib/emails/form-guard.js';
import { newsDb } from '#lib/news/db.js';
import { notMailed, signUp } from '#lib/news/list.js';

/** Same Formspree form as downloads — backup if Resend send fails. */
const FORMSPREE_URL = 'https://formspree.io/f/xnngaegg';
const TEAM = 'team@faf.one';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let resend: Resend | null = null;
function getResend(): Resend | null {
	if (!resend && RESEND_API_KEY) {
		resend = new Resend(RESEND_API_KEY);
	}
	return resend;
}

async function subscribeFormspree(email: string, source: string): Promise<{ ok: boolean; error?: string }> {
	const res = await fetch(FORMSPREE_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify({
			email,
			type: 'Blog / Newsletter Signup',
			source: source || 'faf.one/subscribe',
			timestamp: new Date().toISOString()
		})
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		return { ok: false, error: text || `Formspree HTTP ${res.status}` };
	}
	return { ok: true };
}

/** Notify team@ — one email per signup. Search Gmail for [Subscribe]. */
async function notifyTeam(client: Resend, email: string, source: string): Promise<{ ok: boolean; error?: string }> {
	const { error } = await client.emails.send({
		from: 'FAF Subscribe <team@faf.one>',
		replyTo: email,
		to: TEAM,
		subject: `[Subscribe] ${email}`,
		text: [
			'New signup',
			'',
			`Email: ${email}`,
			`Source: ${source}`,
			`When: ${new Date().toISOString()}`,
			'',
			'Reply-To is the subscriber.'
		].join('\n'),
		html: `
<!DOCTYPE html><html><body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#333;max-width:560px;margin:0 auto;padding:20px;">
  <h2 style="color:#FF6B35;margin:0 0 16px;">New signup</h2>
  <p style="margin:0 0 8px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
  <p style="margin:0 0 8px;"><strong>Source:</strong> ${escapeHtml(source)}</p>
  <p style="margin:0;color:#888;font-size:13px;">${new Date().toISOString()}</p>
</body></html>`.trim()
	});

	if (error) return { ok: false, error: error.message };
	return { ok: true };
}

/** True once the sign-up is saved and its email has gone (or already went today). */
async function saveSignUp(client: Resend, email: string, source: string): Promise<boolean> {
	const db = newsDb();
	if (!db) return false;
	try {
		const person = await signUp(db, email, source);
		if (!person) return true;
		const error = await sendNewsLink(client, person);
		if (!error) return true;
		console.error('❌ News link not sent:', error);
		await notMailed(db, person.id);
	} catch (err) {
		console.error('❌ News list failed:', err instanceof Error ? err.message : err);
	}
	return false;
}

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	try {
		const body = await request.json().catch(() => ({}));
		if (body.website) return Response.json({ message: 'Subscribed!', subscribed: true });
		const email = typeof body.email === 'string' ? body.email.trim() : '';
		const source = typeof body.source === 'string' ? body.source.slice(0, 100) : 'faf.one/subscribe';

		if (!email || !EMAIL_RE.test(email)) {
			return Response.json({ error: 'Invalid email address' }, { status: 400 });
		}
		if (!allowPost(getClientAddress)) {
			return Response.json({ error: 'Too many sign-ups. Try again in an hour.' }, { status: 429 });
		}

		const client = getResend();
		if (client) {
			if (await saveSignUp(client, email, source)) {
				return Response.json({ message: 'Check your email', subscribed: true, confirm: true });
			}
			const team = await notifyTeam(client, email, source);
			if (team.ok) {
				await sendAutoReply(client, email, 'subscribe');
				console.log(`✅ New subscriber (Resend → team@): ${email} from ${source}`);
				return Response.json({ message: 'Subscribed!', subscribed: true, via: 'resend' });
			}
			console.error('❌ Resend subscribe notify failed:', team.error);
		}

		// Backup
		const fs = await subscribeFormspree(email, source);
		if (!fs.ok) {
			console.error('❌ Formspree subscribe error:', fs.error);
			return Response.json({ error: 'Failed to subscribe' }, { status: 500 });
		}

		console.log(`✅ New subscriber (Formspree): ${email} from ${source}`);
		return Response.json({ message: 'Subscribed!', subscribed: true, via: 'formspree' });
	} catch (error) {
		console.error('❌ Subscribe error:', error);
		return Response.json({ error: 'Failed to subscribe' }, { status: 500 });
	}
};
