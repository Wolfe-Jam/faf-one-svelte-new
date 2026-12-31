import { describe, expect, it, vi } from 'vitest';

const sent: unknown[] = [];
const stored: unknown[] = [];
vi.mock('#lib/emails/send-license-email.js', () => ({
	sendLicenseEmail: async (l: unknown) => (sent.push(l), { success: true })
}));
vi.mock('#lib/license-store.js', () => ({
	storeLicense: async (l: unknown) => void stored.push(l),
	getNextLicenseNumber: async () => 1
}));

const { POST } = await import('./stripe-webhook/+server');

describe('the retired license webhook', () => {
	it('issues, stores and emails nothing for a payment event', async () => {
		const event = {
			type: 'checkout.session.completed',
			data: { object: { customer_details: { email: 'a@example.com' }, metadata: { tier: 'pro' } } }
		};
		const res = await (POST as (e: object) => Promise<Response>)({
			request: new Request('https://faf.one/api/stripe-webhook', {
				method: 'POST',
				headers: { 'stripe-signature': 'made-up' },
				body: JSON.stringify(event)
			})
		});
		expect(res.status).toBe(200);
		expect(await res.json()).toEqual({ received: true, retired: true });
		expect(sent).toEqual([]);
		expect(stored).toEqual([]);
	});
});
