import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { NewsDb } from '../../lib/news/list';
import { env } from './workers.stub';

type Mail = { to: string; subject: string; html: string };
const sent: Mail[] = [];
let refuse: (mail: Mail) => boolean;
vi.mock('resend', () => ({
	Resend: class {
		emails = {
			send: async (mail: Mail) => {
				await new Promise((r) => setTimeout(r, 5));
				if (refuse(mail)) return { data: null, error: { message: 'refused' } };
				sent.push(mail);
				return { data: { id: '1' }, error: null };
			}
		};
	}
}));

const { POST } = await import('./subscribe/+server');
const { load, actions } = await import('../news/[id]/+page.server');

const DAY = 24 * 60 * 60 * 1000;
let sqlite: DatabaseSync;
let visitor = 0;
let address = '';
const rows = () => sqlite.prepare('SELECT * FROM subscribers ORDER BY created_at').all() as Record<string, unknown>[];
const id = () => String(rows()[0].id);

/** The same calls as Cloudflare's D1, on a real SQLite database with the real migration. */
function d1(db: DatabaseSync): NewsDb {
	return {
		prepare: (sql) => ({
			bind: (...values) => ({
				first: async <T>() => (db.prepare(sql).get(...(values as string[])) as T) ?? null,
				run: async () => db.prepare(sql).run(...(values as string[]))
			})
		})
	};
}

const post = (email = address, more: object = {}) =>
	(POST as unknown as (e: object) => Promise<Response>)({
		getClientAddress: () => `news-${++visitor}`,
		request: new Request('https://faf.one/', { method: 'POST', body: JSON.stringify({ email, source: 'test form', ...more }) })
	});
const open = async (key: string) => {
	const headers: Record<string, string> = {};
	const data = await (load as unknown as (e: object) => Promise<{ state: string }>)({ params: { id: key }, setHeaders: (h: object) => Object.assign(headers, h) });
	return { state: data.state, headers };
};
const press = (button: 'confirm' | 'leave', key: string) => (actions[button] as unknown as (e: object) => Promise<unknown>)({ params: { id: key } });

beforeEach(() => {
	vi.useRealTimers();
	vi.restoreAllMocks();
	for (const k of ['log', 'warn', 'error'] as const) vi.spyOn(console, k).mockImplementation(() => {});
	sent.length = 0;
	refuse = () => false;
	address = `person${++visitor}@example.com`;
	sqlite = new DatabaseSync(':memory:');
	sqlite.exec(readFileSync('migrations/0001_news.sql', 'utf8'));
	env.NEWS_DB = d1(sqlite);
});

describe('signing up', () => {
	it('saves them as not confirmed, and emails only them, with their link', async () => {
		const res = await post(address.toUpperCase());
		expect(await res.json()).toMatchObject({ subscribed: true, confirm: true });
		expect(rows()).toMatchObject([{ email: address, source: 'test form', confirmed_at: null }]);
		expect(sent.map((m) => [m.to, m.subject])).toEqual([[address, 'Confirm your sign-up for FAF news']]);
		expect(sent[0].html).toContain(`https://faf.one/news/${id()}`);
		expect(id()).toMatch(/^[0-9a-f-]{36}$/);
	});

	it('emails an address once a day, even for sign-ups at the same moment', async () => {
		const all = await Promise.all([post(), post(), post(address.toUpperCase())]);
		expect(all.map((r) => r.status)).toEqual([200, 200, 200]);
		expect(sent).toHaveLength(1);
		sqlite.exec(`UPDATE subscribers SET mailed_at = mailed_at - ${DAY}`);
		await post();
		expect(sent).toHaveLength(2);
		expect(rows()).toHaveLength(1);
	});

	it('gives someone already on the list the same answer, and a link to leave', async () => {
		const first = await (await post()).text();
		await press('confirm', id());
		sqlite.exec(`UPDATE subscribers SET mailed_at = mailed_at - ${DAY}`);
		sent.length = 0;
		expect(await (await post()).text()).toBe(first);
		expect(sent.map((m) => m.subject)).toEqual(["You're already signed up"]);
		expect(rows()[0].confirmed_at).not.toBeNull();
	});

	it('deletes sign-ups nobody confirmed for 7 days, and keeps everyone else', async () => {
		const old = Date.now() - 8 * DAY;
		const add = sqlite.prepare('INSERT INTO subscribers VALUES (?, ?, ?, ?, ?, ?)');
		add.run('a', 'old-pending@example.com', 's', old, old, null);
		add.run('b', 'old-unsent@example.com', 's', old, null, null);
		add.run('c', 'old-confirmed@example.com', 's', old, old, old);
		add.run('d', 'asked-again@example.com', 's', old, Date.now() - 6 * DAY, null);
		await post();
		expect(rows().map((r) => r.email).sort()).toEqual(['asked-again@example.com', 'old-confirmed@example.com', address].sort());
	});
});

describe('no sign-up is lost', () => {
	const teamToldAndNotAskedToConfirm = async () => {
		const res = await post();
		expect(res.status).toBe(200);
		expect(await res.json()).not.toHaveProperty('confirm');
		expect(sent.some((m) => m.to === 'team@faf.one' && m.subject.includes(address))).toBe(true);
	};

	it('tells team@ when the confirm email is refused, and the next try sends at once', async () => {
		refuse = (m) => m.subject.startsWith('Confirm');
		await teamToldAndNotAskedToConfirm();
		refuse = () => false;
		sent.length = 0;
		expect(await (await post()).json()).toHaveProperty('confirm', true);
		expect(sent.map((m) => m.to)).toEqual([address]);
	});
	it('tells team@ when the database fails', async () => {
		sqlite.exec('DROP TABLE subscribers');
		await teamToldAndNotAskedToConfirm();
	});
	it('tells team@ where there is no database', async () => {
		delete env.NEWS_DB;
		await teamToldAndNotAskedToConfirm();
	});
});

describe('the link', () => {
	it('changes nothing when opened, and stays out of caches, search and other sites', async () => {
		await post();
		const { state, headers } = await open(id());
		expect(state).toBe('pending');
		expect(rows()[0].confirmed_at).toBeNull();
		expect(headers).toEqual({ 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'same-origin' });
	});

	it('confirms, and tells the team once', async () => {
		await post();
		sent.length = 0;
		await press('confirm', id());
		await press('confirm', id());
		expect((await open(id())).state).toBe('on');
		expect(sent.map((m) => [m.to, m.subject])).toEqual([['team@faf.one', `[Subscribe] ${address}`]]);
	});

	it('still confirms when the note to the team is refused', async () => {
		await post();
		refuse = () => true;
		await press('confirm', id());
		expect((await open(id())).state).toBe('on');
	});

	it('leaves: the address is gone, and only that one', async () => {
		await post();
		const mine = id();
		await post(`other-${address}`);
		await press('confirm', mine);
		await press('leave', mine);
		expect((await open(mine)).state).toBe('gone');
		expect(rows().map((r) => r.email)).toEqual([`other-${address}`]);
	});

	it('does nothing for a link nobody has', async () => {
		await post();
		await press('confirm', 'nobody');
		await press('leave', 'nobody');
		expect((await open('nobody')).state).toBe('gone');
		expect(rows()).toMatchObject([{ confirmed_at: null }]);
	});
});
