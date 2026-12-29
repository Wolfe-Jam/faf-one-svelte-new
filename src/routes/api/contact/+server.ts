/**
 * 📧 Contact Form Endpoint
 *
 * Sends contact form submissions to team@faf.one via Resend
 */

import type { RequestHandler } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY } from '$app/env/private';
import { sendAutoReply } from '#lib/emails/auto-reply.js';
import { allowPost, escapeHtml } from '#lib/emails/form-guard.js';

// Lazy-initialize to avoid build-time errors
let resend: Resend | null = null;
function getResend(): Resend | null {
	if (!resend && RESEND_API_KEY) {
		resend = new Resend(RESEND_API_KEY);
	}
	return resend;
}

interface ContactFormData {
	email: string;
	message: string;
	name?: string;
	category?: string;
	company?: string;
	/** The bot trap: a person never sees it. */
	website?: string;
}

function generateContactEmailHTML(data: ContactFormData): string {
	const categoryLabel = data.category
		? ({
			bug: '🐛 Bug Report',
			feature: '✨ Feature Request',
			question: '❓ Question',
			feedback: '💬 Feedback'
		})[data.category] || 'General'
		: 'General';

	return `
<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<style>
		body {
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
			line-height: 1.6;
			color: #333;
			max-width: 600px;
			margin: 0 auto;
			padding: 20px;
		}
		.header {
			background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
			color: white;
			padding: 20px;
			border-radius: 8px 8px 0 0;
		}
		.content {
			background: #f9f9f9;
			padding: 20px;
			border-radius: 0 0 8px 8px;
		}
		.field {
			background: white;
			padding: 15px;
			margin: 10px 0;
			border-radius: 8px;
			border-left: 3px solid #FF6B35;
		}
		.label {
			color: #666;
			font-size: 0.875rem;
			font-weight: 600;
			text-transform: uppercase;
			letter-spacing: 0.05em;
			margin-bottom: 5px;
		}
		.value {
			color: #333;
			font-size: 1rem;
		}
		.message-box {
			background: white;
			padding: 20px;
			margin: 15px 0;
			border-radius: 8px;
			border: 2px solid #FF6B35;
		}
		.footer {
			text-align: center;
			color: #666;
			font-size: 0.875rem;
			margin-top: 20px;
			padding-top: 20px;
			border-top: 1px solid #ddd;
		}
	</style>
</head>
<body>
	<div class="header">
		<h2 style="margin: 0;">📧 New Contact Form Submission</h2>
	</div>

	<div class="content">
		<div class="field">
			<div class="label">From</div>
			<div class="value">${escapeHtml(data.email)}</div>
		</div>

		${data.name ? `
		<div class="field">
			<div class="label">Name</div>
			<div class="value">${escapeHtml(data.name)}</div>
		</div>
		` : ''}

		<div class="field">
			<div class="label">Category</div>
			<div class="value">${categoryLabel}</div>
		</div>

		${data.company ? `
		<div class="field">
			<div class="label">Company/Project</div>
			<div class="value">${escapeHtml(data.company)}</div>
		</div>
		` : ''}

		<div class="message-box">
			<div class="label">Message</div>
			<div class="value">${escapeHtml(data.message).replace(/\n/g, '<br>')}</div>
		</div>

		<div class="footer">
			<p>Sent from faf.one contact form</p>
			<p>Reply directly to: <strong>${escapeHtml(data.email)}</strong></p>
		</div>
	</div>
</body>
</html>
	`.trim();
}

function generateContactEmailText(data: ContactFormData): string {
	const categoryLabel = data.category
		? ({
			bug: 'Bug Report',
			feature: 'Feature Request',
			question: 'Question',
			feedback: 'Feedback'
		})[data.category] || 'General'
		: 'General';

	return `
New Contact Form Submission

From: ${data.email}
${data.name ? `Name: ${data.name}` : ''}
Category: ${categoryLabel}
${data.company ? `Company/Project: ${data.company}` : ''}

Message:
${data.message}

---
Sent from faf.one contact form
Reply to: ${data.email}
	`.trim();
}

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	if (!RESEND_API_KEY) {
		console.error('❌ RESEND_API_KEY not set');
		return Response.json({
			success: false,
			error: 'Email service not configured'
		}, { status: 500 });
	}

	try {
		const data: ContactFormData = await request.json();
		if (data.website) return Response.json({ success: true, message: 'Message sent successfully' });

		// Validate required fields
		if (!data.email || !data.message) {
			return Response.json({
				success: false,
				error: 'Email and message are required'
			}, { status: 400 });
		}

		// Validate email format
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(data.email)) {
			return Response.json({
				success: false,
				error: 'Invalid email address'
			}, { status: 400 });
		}
		if (!allowPost(getClientAddress)) {
			return Response.json({
				success: false,
				error: 'Too many messages. Try again in an hour, or email team@faf.one.'
			}, { status: 429 });
		}

		// Send email via Resend
		const client = getResend();
		if (!client) {
			return Response.json({
				success: false,
				error: 'Email service not configured'
			}, { status: 500 });
		}
		const { data: emailData, error } = await client.emails.send({
			from: 'FAF Contact <team@faf.one>',
			replyTo: data.email,
			to: 'team@faf.one',
			subject: `[Contact Form] ${data.category ? data.category.charAt(0).toUpperCase() + data.category.slice(1) : 'General'} - ${data.email}`,
			html: generateContactEmailHTML(data),
			text: generateContactEmailText(data)
		});

		if (error) {
			console.error('❌ Contact email send error:', error);
			return Response.json({
				success: false,
				error: error.message
			}, { status: 500 });
		}

		console.log(`✅ Contact form email sent from ${data.email}, ID: ${emailData?.id}`);

		await sendAutoReply(client, data.email, 'contact');

		return Response.json({
			success: true,
			message: 'Message sent successfully'
		});

	} catch (error) {
		console.error('❌ Contact form error:', error);
		return Response.json({
			success: false,
			error: error instanceof Error ? error.message : 'Unknown error'
		}, { status: 500 });
	}
};
