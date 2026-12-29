import { beforeEach, describe, expect, it, vi } from 'vitest';

type Mail = { to: string; subject: string; html: string };
const sent: Mail[] = [];
/** Each test is a new visitor with a new address: the caps remember. */
let visitor = 0;
let address = '';
let answer: (mail: Mail) => Promise<{ data: unknown; error: { message: string } | null }>;
vi.mock('resend', () => ({
	Resend: class {
		emails = { send: (mail: Mail) => answer(mail) };
	}
}));

const { POST: contact } = await import('./contact/+server');
const { POST: subscribe } = await import('./subscribe/+server');
const post = (handler: unknown, body: object, ip = `visitor-${++visitor}`): Promise<Response> =>
	(handler as (e: object) => Promise<Response>)({
		getClientAddress: () => ip,
		request: new Request('https://faf.one/', { method: 'POST', body: JSON.stringify(body) })
	});

const forms = [
	{ name: 'contact', handler: contact, body: { message: 'Hello', name: 'Ann Lee' }, subject: 'Got your message' },
	{ name: 'subscribe', handler: subscribe, body: { source: 'test' }, subject: 'Thanks for signing up' }
];

beforeEach(() => {
	sent.length = 0;
	address = `a${++visitor}@example.com`;
	vi.restoreAllMocks();
	vi.spyOn(console, 'log').mockImplementation(() => {});
	vi.spyOn(console, 'warn').mockImplementation(() => {});
	// Slow on purpose: an email counts only once it has really gone out.
	answer = async (mail) => {
		await new Promise((r) => setTimeout(r, 20));
		sent.push(mail);
		return { data: { id: '1' }, error: null };
	};
});

describe.each(forms)('$name', ({ handler, body: words, subject }) => {
	let body: Record<string, string>;
	beforeEach(() => {
		body = { ...words, email: address };
	});

	it('has sent the team its copy and the visitor a reply by the time it answers', async () => {
		const res = await post(handler, body);
		expect(res.status).toBe(200);
		expect(sent.map((m) => m.to)).toEqual(['team@faf.one', address]);
		expect(sent[1].subject).toBe(subject);
	});

	it('puts none of the visitor\'s words in the reply', async () => {
		await post(handler, { ...body, name: 'https://evil.example', message: 'evil words', source: 'evil source', company: 'evil co' });
		expect(sent).toHaveLength(2);
		expect(sent[1].subject + sent[1].html).not.toContain('evil');
	});

	it.each([
		['is refused', async () => ({ data: null, error: { message: 'no' } })],
		['can\'t be sent', async () => { throw new Error('network'); }]
	])('still succeeds when only the reply %s', async (_, fail) => {
		const ok = answer;
		answer = (mail) => (mail.to === 'team@faf.one' ? ok(mail) : fail());
		expect((await post(handler, body)).status).toBe(200);
		expect(sent).toHaveLength(1);
		expect(console.warn).toHaveBeenCalledOnce();
	});

	it('replies to an address once a day, and still tells the team every time', async () => {
		for (let i = 0; i < 4; i++) expect((await post(handler, { ...body, email: i % 2 ? address.toUpperCase() : address })).status).toBe(200);
		expect(sent.filter((m) => m.to === 'team@faf.one')).toHaveLength(4);
		expect(sent).toHaveLength(5);
	});

	it('stops one visitor after 5 posts in an hour, whatever address they type', async () => {
		const codes: number[] = [];
		for (let i = 0; i < 6; i++) codes.push((await post(handler, { ...body, email: `x${i}-${address}` }, `ip-${address}`)).status);
		expect(codes).toEqual([200, 200, 200, 200, 200, 429]);
		expect(sent).toHaveLength(10);
		expect((await post(handler, body)).status).toBe(200);
	});

	it('sends nothing when the bot trap is filled in, and does not say so', async () => {
		expect((await post(handler, { ...body, website: 'https://spam.example' })).status).toBe(200);
		expect(sent).toHaveLength(0);
	});

	it('shows the team a visitor\'s words as text, never as markup', async () => {
		const bad = '<a href="https://evil.example">click</a>';
		await post(handler, { ...body, email: `<img/src=x>${address}`, name: bad, company: bad, message: `${bad}\nline two`, source: bad });
		expect(sent[0].to).toBe('team@faf.one');
		expect(sent[0].html).not.toMatch(/<a href="https:\/\/evil|<img\/src/);
		expect(sent[0].html).toContain('&lt;a href=&quot;https://evil.example&quot;&gt;');
	});

	it('answers within 5 seconds when the reply hangs', async () => {
		vi.useFakeTimers();
		const ok = answer;
		answer = (mail) => (mail.to === 'team@faf.one' ? ok(mail) : new Promise(() => {}));
		const res = post(handler, body);
		await vi.advanceTimersByTimeAsync(5100);
		vi.useRealTimers();
		expect((await res).status).toBe(200);
		expect(console.warn).toHaveBeenCalledOnce();
	}, 3000);

	it('sends nothing for a bad address', async () => {
		expect((await post(handler, { ...body, email: 'not an address' })).status).toBe(400);
		expect(sent).toHaveLength(0);
	});
});
