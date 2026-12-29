import type { Resend } from 'resend';
import { sendMail } from './auto-reply.js';
import { escapeHtml } from './form-guard.js';

const NOTES = {
	'waiting to confirm': "They've been sent the confirm link. If you don't hear that they confirmed, it may be in spam or the address may be wrong.",
	confirmed: "They pressed Confirm and they're on the list.",
	'add by hand': "The list or the confirm email failed, so they're not on the list yet."
};

/** Tells team@ about a sign-up: one email per step. Replying writes to the person. Returns what went wrong, or null. */
export async function tellTeam(client: Resend, person: { email: string; source: string }, step: keyof typeof NOTES): Promise<string | null> {
	const error = await sendMail(client, {
		from: 'FAF Subscribe <team@faf.one>',
		replyTo: person.email,
		to: 'team@faf.one',
		subject: `[Subscribe] ${step}: ${person.email}`,
		html: `<p><strong>${escapeHtml(person.email)}</strong>, from ${escapeHtml(person.source)}</p><p>${NOTES[step]}</p>`
	});
	if (error) console.warn(`⚠️ Note to team@ not sent (${step}):`, error);
	return error;
}
