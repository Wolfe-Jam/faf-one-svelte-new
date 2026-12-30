/**
 * A person's own link to the FAF news list: confirm, or leave.
 * Opening it changes nothing (mail scanners open links); only the buttons do.
 */
import type { Actions, PageServerLoad } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$app/env/private';
import { tellTeam } from '#lib/emails/team-note.js';
import { newsDb } from '#lib/news/db.js';
import { confirm, find, leave } from '#lib/news/list.js';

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

export const actions: Actions = {
	confirm: async ({ params }) => {
		const db = newsDb();
		const person = db && (await confirm(db, params.id));
		if (person && RESEND_API_KEY) await tellTeam(new Resend(RESEND_API_KEY), person, 'confirmed');
		return { done: 'confirm' as const };
	},
	leave: async ({ params }) => {
		const db = newsDb();
		if (db) await leave(db, params.id);
		return { done: 'leave' as const };
	}
};
