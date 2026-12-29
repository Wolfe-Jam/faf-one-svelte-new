/** What the public forms that send email share: a cap per visitor, and safe text for the email. */
import { allow } from '#lib/rate-limit.js';

const HOUR = 60 * 60 * 1000;

/** True for a visitor's first 5 form posts in an hour, all forms together. */
export function allowPost(getClientAddress: () => string): boolean {
	let ip = 'unknown';
	try {
		ip = getClientAddress();
	} catch {
		// no client address in this environment
	}
	return allow(`form-ip:${ip}`, 5, HOUR);
}

/** A visitor's text, shown in an email as text: never as a link, an image or markup. */
export function escapeHtml(text: unknown): string {
	return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
