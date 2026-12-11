/**
 * Enquiry endpoint for the wolfejam.dev contact form (The Worth-It Service and any other offer).
 *
 * Before 2026-12-11 that form only opened a mailto: draft, so an enquiry reached nobody unless the
 * visitor's mail app sent it. This endpoint sends it instead: plain text, to james@wolfejames.com,
 * bcc team@faf.one, Reply-To the visitor. Only wolfejam.dev may post here (CORS).
 */
import type { RequestHandler } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$app/env/private';

const TO = 'james@wolfejames.com';
const BCC = 'team@faf.one';
const ALLOWED = new Set(['https://wolfejam.dev', 'https://www.wolfejam.dev']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let resend: Resend | null = null;
const client = () => (resend ??= RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null);

function cors(origin: string | null): Record<string, string> {
	return origin && ALLOWED.has(origin)
		? {
				'Access-Control-Allow-Origin': origin,
				'Access-Control-Allow-Methods': 'POST, OPTIONS',
				'Access-Control-Allow-Headers': 'Content-Type',
				Vary: 'Origin'
			}
		: {};
}

const reply = (status: number, body: object, origin: string | null) =>
	Response.json(body, { status, headers: cors(origin) });

export const OPTIONS: RequestHandler = ({ request }) =>
	new Response(null, { status: 204, headers: cors(request.headers.get('origin')) });

export const POST: RequestHandler = async ({ request }) => {
	const origin = request.headers.get('origin');
	if (!origin || !ALLOWED.has(origin)) return reply(403, { error: 'Not allowed' }, origin);

	const raw = await request.json().catch(() => null);
	const body: Record<string, unknown> = raw && typeof raw === 'object' ? raw : {};
	const str = (k: string, max: number) => {
		const v = body[k];
		return typeof v === 'string' ? v.trim().slice(0, max) : '';
	};
	// One line only (no CR/LF or other control characters) for anything that reaches the subject.
	const line = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
	const name = line(str('name', 120));
	const email = str('email', 200);
	const message = str('message', 5000);
	const offer = line(str('offer', 80));

	// Honeypot: a hidden field people never fill. Bots get a quiet success.
	if (str('zz_hp', 200)) return reply(200, { sent: true }, origin);
	if (!name || !message || !EMAIL_RE.test(email)) return reply(400, { error: 'Name, email and message are needed' }, origin);

	const c = client();
	if (!c) return reply(503, { error: 'Mail is not configured' }, origin);

	let error: { message: string } | null = null;
	try {
		({ error } = await c.emails.send({
		from: 'wolfejam.dev <team@faf.one>',
		to: TO,
		bcc: BCC,
		replyTo: email,
		subject: `[wolfejam.dev] ${offer || 'Enquiry'} — ${name}`,
		text: [
			`New enquiry from wolfejam.dev${offer ? ` (${offer})` : ''}`,
			'',
			`Name: ${name}`,
			`Email: ${email}`,
			'',
			message,
			'',
			`Sent ${new Date().toISOString()}. Reply goes to the visitor.`
		].join('\n')
		}));
	} catch (e) {
		error = { message: e instanceof Error ? e.message : String(e) };
	}
	if (error) {
		console.error('enquiry send failed:', error.message);
		return reply(502, { error: 'Could not send' }, origin);
	}
	return reply(200, { sent: true }, origin);
};
