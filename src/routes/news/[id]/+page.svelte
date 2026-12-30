<script lang="ts">
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>FAF news</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="news">
	<h1>FAF news</h1>
	{#if data.state === 'pending'}
		<p>Press Confirm to get FAF news by email.</p>
		<form method="POST" action="?/confirm"><button class="go">Confirm</button></form>
		<p class="small">Not you? Close this page and you won't be added.</p>
	{:else if data.state === 'on'}
		<p>{form?.done === 'confirm' ? "Thank you, you're on the list." : "You're on the list."}</p>
		<form method="POST" action="?/leave"><button>Unsubscribe</button></form>
		<p class="small">Unsubscribing deletes your address from this list.</p>
	{:else if form?.done === 'leave'}
		<p>You're off the list, and your address is deleted from it.</p>
	{:else}
		<p>This link isn't on the list. It may have expired, or you've already unsubscribed.</p>
		<p class="small">To join, use "Stay in the loop" below.</p>
	{/if}
</main>

<style>
	.news {
		max-width: 520px;
		margin: 0 auto;
		padding: 64px 20px 96px;
		color: var(--faf-dark);
	}
	h1 {
		font-size: 2rem;
		margin: 0 0 16px;
	}
	p {
		line-height: 1.6;
		margin: 0 0 20px;
	}
	.small {
		font-size: 0.9rem;
		margin-top: 20px;
	}
	button {
		font: inherit;
		font-weight: 700;
		padding: 12px 24px;
		border: 1px solid currentColor;
		border-radius: 6px;
		background: transparent;
		color: inherit;
		cursor: pointer;
	}
	button.go {
		background: var(--faf-orange);
		border-color: var(--faf-orange);
		color: var(--faf-on-accent);
	}
</style>
