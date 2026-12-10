<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';

	// X share — AAIF, vendor-neutral, no I/me/my.
	const shareText = `Didn't see this one coming.

Named a Principal Ambassador (Level 7) by the Agentic AI Foundation. Honored, and grateful to everyone who reviewed, merged and scored the work.

Plenty more to learn, and plenty to put back into the foundation.`;
	const shareUrl = 'https://faf.one/blog/aaif-principal-ambassador';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });

	const badge = 'https://www.credly.com/badges/703c3143-f11b-46fc-a1d3-c27771f0aca2';
	const profile = 'https://www.credly.com/users/james-wolfe-harrison';
</script>

<svelte:head>
	<title>Principal Ambassador | AAIF Level 7</title>
	<meta name="description" content="Named a Principal Ambassador (Level 7) by the Agentic AI Foundation, the top level of its Ambassador program. Honored, and grateful." />
	<meta property="og:title" content="Principal Ambassador | AAIF Level 7" />
	<meta property="og:description" content="The top level of the Agentic AI Foundation Ambassador program. Didn't see this one coming." />
	<meta property="og:type" content="article" />
	<meta property="og:image" content="https://faf.one/blog/aaif-principal-ambassador-hero.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://faf.one/blog/aaif-principal-ambassador-hero.png" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / Principal Ambassador
		</div>

		<h1>Principal Ambassador</h1>
		<p class="subtitle">Level 7 at the Agentic AI Foundation. Didn't see this one coming.</p>
		<div class="meta">
			<time datetime="2026-12-10">December 10, 2026</time>
			<span class="separator">•</span>
			<span class="category foundation">Foundation</span>
		</div>
	</header>

	<div class="hero-image">
		<img src="/blog/aaif-principal-ambassador-hero.png" alt="Two Agentic AI Foundation badges: Ambassador 2026, and Level 7 Principal Ambassador" width="1200" height="627" />
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> The Agentic AI Foundation has named me a <strong>Principal Ambassador (Level 7)</strong>, the top level of its Ambassador program, issued by The Linux Foundation. I'm honored, and grateful.
			</p>
		</section>

		<section>
			<h2>What the two badges mean</h2>
			<ul>
				<li><strong>Ambassador 2026:</strong> selected as an Agentic AI Foundation Ambassador, in June. <a href="/blog/aaif-ambassador">The first post</a> is where it started.</li>
				<li><strong>Principal Ambassador (Level 7):</strong> the top level. It takes 1,100 points of contributions, in at least two formats (code, tutorials, writing) and across at least two AAIF projects.</li>
			</ul>
			<p>Both badges, with Credly's criteria: <a href={badge} target="_blank" rel="noopener">the Level 7 badge</a> · <a href={profile} target="_blank" rel="noopener">all badges</a>.</p>
		</section>

		<section>
			<h2>Thank you</h2>
			<p>To the maintainers who reviewed and merged the work, to the AAIF team who scored every piece of it, and to everyone who read the tutorials and tried them.</p>
		</section>

		<section>
			<h2>What's next</h2>
			<p>The best part of this program has been learning in the open. There's plenty more to learn, and I'm looking forward to putting it back into the foundation and its projects.</p>
			<p>The projects are all public: <a href="https://github.com/aaif" target="_blank" rel="noopener">github.com/aaif</a>.</p>
		</section>

		<section class="share-section">
			<a href={xIntent} target="_blank" rel="noopener" class="share-btn">Post on X</a>
		</section>

		<section class="footer-note">
			<p>Open standards, in the open.</p>
		</section>
	</article>
</div>

<style>
	:global(body) {
		background: var(--faf-page-bg);
	}

	.blog-post {
		max-width: 760px;
		margin: 0 auto;
		padding: 2rem 1rem 4rem;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
		color: var(--faf-black);
	}

	.breadcrumb {
		font-size: 0.9rem;
		color: var(--faf-dark);
		margin-bottom: 1.5rem;
	}
	.breadcrumb a {
		color: var(--faf-cyan-text);
		text-decoration: none;
	}
	.breadcrumb a:hover {
		text-decoration: underline;
	}

	.post-header h1 {
		font-size: 2.6rem;
		margin: 0 0 0.5rem;
		color: var(--faf-black);
		letter-spacing: -0.02em;
	}

	.subtitle {
		font-size: 1.25rem;
		color: var(--faf-black);
		margin: 0 0 1rem;
		line-height: 1.5;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.9rem;
		color: var(--faf-dark);
		margin-bottom: 2.5rem;
	}
	.separator {
		color: var(--faf-dark);
	}
	.category {
		padding: 0.25rem 0.75rem;
		border-radius: 999px;
		font-size: 0.8rem;
		font-weight: 600;
		color: #fff; /* literal-ok: Foundation pill text, paired with its category bg */
	}
	.category.foundation {
		background: #1d8348; /* literal-ok: Foundation category colour */
	}

	.hero-image {
		margin: -1rem -1rem 2rem -1rem;
		border-radius: 12px;
		overflow: hidden;
	}
	.hero-image img {
		width: 100%;
		height: auto;
		display: block;
	}

	/* The site-wide section rule adds 96px top and bottom; posts need none. */
	.post-content section {
		padding: 0;
		margin-bottom: 2.5rem;
	}

	.post-content h2 {
		font-size: 1.6rem;
		color: var(--faf-black);
		margin: 0 0 1rem;
		letter-spacing: -0.01em;
	}

	.post-content p {
		line-height: 1.75;
		margin: 0 0 1rem;
	}

	.post-content a {
		color: var(--faf-cyan-text);
	}

	.lead {
		font-size: 1.1rem;
		line-height: 1.8;
		background: var(--faf-surface);
		color: var(--faf-black);
		border-left: 4px solid #1d8348; /* literal-ok: Foundation category accent border */
		padding: 1.25rem 1.5rem;
		border-radius: 0 8px 8px 0;
	}
	.intro .lead + .lead {
		margin-top: 1rem;
	}
	.post-content ul {
		line-height: 1.9;
		padding-left: 1.25rem;
	}

	.post-content code {
		padding: 0.12rem 0.4rem;
		border-radius: 4px;
		font-family: 'SF Mono', 'Fira Code', Menlo, monospace;
		font-size: 0.9em;
	}

	.share-section {
		text-align: center;
		margin: 3rem 0 2rem;
	}
	.post-content a.share-btn {
		display: inline-block;
		background: var(--faf-solid-bg);
		color: var(--faf-solid-fg);
		padding: 0.75rem 2rem;
		border-radius: 999px;
		text-decoration: none;
		font-weight: 600;
	}
	.share-btn:hover {
		opacity: 0.85;
	}

	.post-content section.footer-note {
		text-align: center;
		color: var(--faf-dark);
		font-size: 0.95rem;
		border-top: 1px solid var(--faf-border);
		padding-top: 2rem;
	}

	@media (max-width: 600px) {
		.post-header h1 {
			font-size: 2rem;
		}
	}
</style>
