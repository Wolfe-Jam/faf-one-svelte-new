import { beforeEach, describe, expect, it, vi } from 'vitest';

type Mail = { to: string; subject: string; html: string };
const sent: Mail[] = [];
let answer: (mail: Mail) => Promise<{ data: unknown; error: { message: string } | null }>;
vi.mock('resend', () => ({
	Resend: class {
		emails = { send: (mail: Mail) => answer(mail) };
	}
}));

const { POST: contact } = await import('./contact/+server');
const { POST: subscribe } = await import('./subscribe/+server');
const post = (handler: unknown, body: object): Promise<Response> =>
	(handler as (e: { request: Request }) => Promise<Response>)({
		request: new Request('https://faf.one/', { method: 'POST', body: JSON.stringify(body) })
	});

const forms = [
	{ name: 'contact', handler: contact, body: { email: 'a@example.com', message: 'Hello', name: 'Ann Lee' }, subject: 'Got your message' },
	{ name: 'subscribe', handler: subscribe, body: { email: 'a@example.com', source: 'test' }, subject: 'Thanks for signing up' }
];

beforeEach(() => {
	sent.length = 0;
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

describe.each(forms)('$name', ({ handler, body, subject }) => {
	it('has sent the team its copy and the visitor a reply by the time it answers', async () => {
		const res = await post(handler, body);
		expect(res.status).toBe(200);
		expect(sent.map((m) => m.to)).toEqual(['team@faf.one', 'a@example.com']);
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

	it('sends nothing for a bad address', async () => {
		expect((await post(handler, { ...body, email: 'not an address' })).status).toBe(400);
		expect(sent).toHaveLength(0);
	});
});
