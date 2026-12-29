/**
 * The FAF news list. Someone signs up, gets a link, and is on the list once they press Confirm.
 * The same link takes them off, which deletes their address.
 */
const DAY = 24 * 60 * 60 * 1000;
/** A sign-up nobody confirms is deleted after this, at the next sign-up. */
const PENDING_DAYS = 7;

/** The part of Cloudflare's D1 this file uses. */
export interface NewsDb {
	prepare(sql: string): {
		bind(...values: unknown[]): {
			first<T>(): Promise<T | null>;
			run(): Promise<unknown>;
		};
	};
}

export interface Subscriber {
	id: string;
	email: string;
	source: string;
	confirmed_at: number | null;
}

/**
 * Records a sign-up. Returns who to email, or null when this address already had its one email today.
 * The day's email is claimed here, in one step, so two sign-ups at once can't both send.
 */
export async function signUp(db: NewsDb, email: string, source: string, now = Date.now()): Promise<Subscriber | null> {
	const address = email.toLowerCase();
	await db
		.prepare('DELETE FROM subscribers WHERE confirmed_at IS NULL AND COALESCE(mailed_at, created_at) < ?')
		.bind(now - PENDING_DAYS * DAY)
		.run();
	await db
		.prepare('INSERT INTO subscribers (id, email, source, created_at) VALUES (?, ?, ?, ?) ON CONFLICT (email) DO NOTHING')
		.bind(crypto.randomUUID(), address, source, now)
		.run();
	return db
		.prepare(
			'UPDATE subscribers SET mailed_at = ? WHERE email = ? AND (mailed_at IS NULL OR mailed_at <= ?) RETURNING id, email, source, confirmed_at'
		)
		.bind(now, address, now - DAY)
		.first<Subscriber>();
}

/** The email didn't go out: the next sign-up may try again at once. */
export async function notMailed(db: NewsDb, id: string): Promise<void> {
	await db.prepare('UPDATE subscribers SET mailed_at = NULL WHERE id = ?').bind(id).run();
}

export async function find(db: NewsDb, id: string): Promise<Subscriber | null> {
	return db.prepare('SELECT id, email, source, confirmed_at FROM subscribers WHERE id = ?').bind(id).first<Subscriber>();
}

/** Puts them on the list. Returns them the first time only, so the team hears once. */
export async function confirm(db: NewsDb, id: string, now = Date.now()): Promise<Subscriber | null> {
	return db
		.prepare('UPDATE subscribers SET confirmed_at = ? WHERE id = ? AND confirmed_at IS NULL RETURNING id, email, source, confirmed_at')
		.bind(now, id)
		.first<Subscriber>();
}

/** Takes them off the list and deletes their address. */
export async function leave(db: NewsDb, id: string): Promise<void> {
	await db.prepare('DELETE FROM subscribers WHERE id = ?').bind(id).run();
}
