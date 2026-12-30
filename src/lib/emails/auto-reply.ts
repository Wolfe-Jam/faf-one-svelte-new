/**
 * The short reply to someone who used a form on faf.one.
 *
 * Await it before answering the request: a Worker stops once it has answered, so a send left
 * running never goes out. It never fails the form: the team already has the message by then.
 *
 * Anyone can type any address into a form, so the reply carries none of the visitor's own words
 * (not even a name): it can't be used to send someone else's message from team@faf.one. Each
 * address gets one a day from each form.
 */
import type { Resend } from 'resend';
import { allow } from '#lib/rate-limit.js';

const DAY = 24 * 60 * 60 * 1000;
/** The visitor waits for an email to go, but not longer than this. */
const WAIT_MS = 5000;

const REPLIES = {
	contact: {
		subject: 'Got your message',
		html: `Got your message — I'll get back to you shortly.<br><br>
        In the meantime, the latest is always at <a href="https://faf.one/blog" style="color:#FF6B35;text-decoration:none;">faf.one/blog</a>.`
	},
	subscribe: {
		subject: 'Thanks for signing up',
		html: `Thanks for signing up for FAF news. We'll email you when there's something worth sharing.<br><br>
        The latest is always at <a href="https://faf.one/blog" style="color:#FF6B35;text-decoration:none;">faf.one/blog</a>.<br><br>
        Didn't sign up, or changed your mind? Reply to this email and we'll take you off.`
	}
};

const page = (body: string) => `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#fff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;">
  <tr><td align="center">
    <table width="560" cellpadding="0" cellspacing="0">
      <tr><td style="padding-bottom:24px;">
        <img src="https://faf.one/orange-smiley.svg" width="48" height="48" alt="FAF" style="display:block;" />
      </td></tr>
      <tr><td style="font-size:18px;font-weight:700;color:#111;padding-bottom:12px;">Hey,</td></tr>
      <tr><td style="font-size:15px;color:#444;line-height:1.6;padding-bottom:20px;">
        ${body}
      </td></tr>
      <tr><td style="font-size:14px;color:#888;border-top:1px solid #eee;padding-top:16px;">
        — James<br>
        <span style="color:#bbb;font-size:12px;">faf.one</span>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;

/** Sends one email. Returns what went wrong, or null; it never throws or hangs. */
export async function sendMail(
	client: Resend,
	mail: { from: string; replyTo: string; to: string; subject: string; html: string }
): Promise<string | null> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const late = new Promise<{ error: { message: string } }>((done) => {
		timer = setTimeout(() => done({ error: { message: 'no answer in time' } }), WAIT_MS);
	});
	try {
		// The Resend client returns its errors; only a network failure is thrown.
		const { error } = await Promise.race([client.emails.send(mail), late]);
		return error ? error.message : null;
	} catch (err) {
		return err instanceof Error ? err.message : String(err);
	} finally {
		clearTimeout(timer);
	}
}

const send = (client: Resend, to: string, subject: string, body: string) =>
	sendMail(client, { from: 'James @ FAF <team@faf.one>', replyTo: 'team@faf.one', to, subject, html: page(body) });

export async function sendAutoReply(client: Resend, to: string, form: keyof typeof REPLIES): Promise<void> {
	if (!allow(`reply:${form}:${String(to).toLowerCase()}`, 1, DAY)) return;
	const error = await send(client, to, REPLIES[form].subject, REPLIES[form].html);
	if (error) console.warn(`⚠️ Auto-reply failed (${form}):`, error);
}

/** The email a sign-up sends: a link to confirm, or for someone already on the list, a link to leave. */
export async function sendNewsLink(client: Resend, to: { id: string; email: string; confirmed_at: number | null }): Promise<string | null> {
	const link = `https://faf.one/news/${to.id}`;
	if (to.confirmed_at) {
		return send(
			client,
			to.email,
			"You're already signed up",
			`You're already on the list for FAF news, so there's nothing to do.<br><br>
        Want to leave? <a href="${link}" style="color:#FF6B35;">Take me off the list</a>.`
		);
	}
	return send(
		client,
		to.email,
		'Confirm your sign-up for FAF news',
		`Please confirm that you'd like FAF news by email.<br><br>
        <a href="${link}" style="display:inline-block;background:#FF6B35;color:#fff;font-weight:700;text-decoration:none;padding:12px 20px;border-radius:6px;">Confirm my sign-up</a><br><br>
        Didn't sign up? Ignore this email and you won't be added.`
	);
}
