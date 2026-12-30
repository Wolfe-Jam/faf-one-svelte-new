/**
 * 📧 Email Subscribe Endpoint
 *
 * Saves the sign-up in our own list and emails the person a link to confirm it (/news/<id>);
 * team@ hears now, and again once they have. If the list or that email fails, team@ is told to
 * add them by hand and the person gets a short reply, so no sign-up is lost. Formspree is backup only.
 *
 * Same spine as contact: RESEND_API_KEY + team@faf.one inbox.
 */

import type { RequestHandler } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$app/env/private';
import { sendAutoReply, sendNewsLink } from '#lib/emails/auto-reply.js';
import { allowPost } from '#lib/emails/form-guard.js';
import { tellTeam } from '#lib/emails/team-note.js';
import { newsDb } from '#lib/news/db.js';
import { notMailed, signUp } from '#lib/news/list.js';

/** Backup if Resend fails. */
const FORMSPREE_URL = 'https://formspree.io/f/xnngaegg';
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

/** True once the sign-up is saved and its email has gone (or already went today). */
async function saveSignUp(client: Resend, email: string, source: string): Promise<boolean> {
	const db = newsDb();
	if (!db) return false;
	try {
		const person = await signUp(db, email, source);
		if (!person) return true;
		const error = await sendNewsLink(client, person);
		if (!error) {
			if (!person.confirmed_at) await tellTeam(client, person, 'waiting to confirm');
			return true;
		}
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
			if (!(await tellTeam(client, { email, source }, 'add by hand'))) {
				await sendAutoReply(client, email, 'subscribe');
				return Response.json({ message: 'Subscribed!', subscribed: true, via: 'resend' });
			}
		}

		// Backup
		const fs = await subscribeFormspree(email, source);
		if (!fs.ok) {
			console.error('❌ Formspree subscribe error:', fs.error);
			return Response.json({ error: 'Failed to subscribe' }, { status: 500 });
		}

		return Response.json({ message: 'Subscribed!', subscribed: true, via: 'formspree' });
	} catch (error) {
		console.error('❌ Subscribe error:', error);
		return Response.json({ error: 'Failed to subscribe' }, { status: 500 });
	}
};
