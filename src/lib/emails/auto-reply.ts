/**
 * The short reply to someone who used a form on faf.one.
 *
 * Await it before answering the request: a Worker stops once it has answered, so a send left
 * running never goes out. It never fails the form: the team already has the message by then.
 *
 * Anyone can type any address into a form, so the reply carries none of the visitor's own words
 * (not even a name): it can't be used to send someone else's message from team@faf.one.
 */
import type { Resend } from 'resend';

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

export async function sendAutoReply(client: Resend, to: string, form: keyof typeof REPLIES): Promise<void> {
	try {
		// The Resend client returns its errors; only a network failure is thrown.
		const { error } = await client.emails.send({
			from: 'James @ FAF <team@faf.one>',
			replyTo: 'team@faf.one',
			to,
			subject: REPLIES[form].subject,
			html: page(REPLIES[form].html)
		});
		if (error) console.warn(`⚠️ Auto-reply failed (${form}):`, error.message);
	} catch (err) {
		console.warn(`⚠️ Auto-reply failed (${form}):`, err instanceof Error ? err.message : err);
	}
}
