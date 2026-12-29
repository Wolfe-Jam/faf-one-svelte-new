/**
 * A person's own link to the FAF news list: confirm, or leave.
 * Opening it changes nothing (mail scanners open links); only the buttons do.
 */
import type { Actions, PageServerLoad } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$app/env/private';
import { escapeHtml } from '#lib/emails/form-guard.js';
import { newsDb } from '#lib/news/db.js';
import { confirm, find, leave, type Subscriber } from '#lib/news/list.js';

export const prerender = false;

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	// The address of this page is the person's key: keep it out of caches, search and other sites.
	// same-origin, not no-referrer: with no-referrer the browser hides the origin and the buttons are refused.
	setHeaders({ 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'same-origin' });
	const db = newsDb();
	const person = db ? await find(db, params.id) : null;
	return {
		canonical: 'https://faf.one/blog',
		state: !person ? ('gone' as const) : person.confirmed_at ? ('on' as const) : ('pending' as const)
	};
};

/** Tells team@ about a new confirmed subscriber. A failure is logged; the person is on the list either way. */
async function tellTeam(person: Subscriber): Promise<void> {
	if (!RESEND_API_KEY) return;
	try {
		const { error } = await new Resend(RESEND_API_KEY).emails.send({
			from: 'FAF Subscribe <team@faf.one>',
			replyTo: person.email,
			to: 'team@faf.one',
			subject: `[Subscribe] ${person.email}`,
			html: `<p>New subscriber, confirmed: ${escapeHtml(person.email)}</p><p>Form: ${escapeHtml(person.source)}</p>`
		});
		if (error) console.warn('⚠️ Subscriber note not sent:', error.message);
	} catch (err) {
		console.warn('⚠️ Subscriber note not sent:', err instanceof Error ? err.message : err);
	}
}

export const actions: Actions = {
	confirm: async ({ params }) => {
		const db = newsDb();
		const person = db && (await confirm(db, params.id));
		if (person) await tellTeam(person);
		return { done: 'confirm' as const };
	},
	leave: async ({ params }) => {
		const db = newsDb();
		if (db) await leave(db, params.id);
		return { done: 'leave' as const };
	}
};
