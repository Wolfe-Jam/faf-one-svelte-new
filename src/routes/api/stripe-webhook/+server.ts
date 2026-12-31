/**
 * Retired 2026-12-31 with the old Pro plan. It issues nothing and reads nothing.
 *
 * It answers 200 so Stripe doesn't retry events still sent here.
 */
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async () => Response.json({ received: true, retired: true });
