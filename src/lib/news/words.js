/**
 * What a sign-up form says once it's sent.
 * @param {{ confirm?: boolean } | null | undefined} answer from /api/subscribe
 */
export function thanks(answer) {
	return answer?.confirm ? 'Almost there: check your email (and spam) and confirm.' : "Thanks, we've got your sign-up.";
}
