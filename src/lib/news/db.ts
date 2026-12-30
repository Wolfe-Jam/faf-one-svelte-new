import { env } from 'cloudflare:workers';
import type { NewsDb } from './list.js';

/** The list's database, or null where it isn't set up (then sign-ups go to team@ as before). */
export function newsDb(): NewsDb | null {
	return (env as { NEWS_DB?: NewsDb }).NEWS_DB ?? null;
}
