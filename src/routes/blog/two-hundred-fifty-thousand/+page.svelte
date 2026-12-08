<script lang="ts">
	/**
	 * 250K MILESTONE POST
	 * Crossing figures in the prose are FROZEN (the meter's reading on the day it crossed):
	 *   250,319 = npm 232,029 · PyPI 13,554 (without_mirrors) · crates.io 4,736
	 *   36 packages, faf.one daily refresh 48279f3, 2026-12-07 (Dec 6 read 249,127).
	 * Milestone days are the meter's: 100k Jun 20 (100,041) · 150k Sep 25 (150,149) ·
	 *   200k Nov 3 (200,070) · 250k Dec 7 (250,319). First package Sep 16 2025.
	 * The film's curve: the 10k/20k posts, then the meter (packages.ts in git): readings from Feb 27, daily from May 19.
 * 50k gaps: 197 · 80 · 97 · 39 · 34 days. The last is the fastest, and the only one with no step in it.
	 * The tiles are FED from #lib/data/packages.js (daily auto-refresh).
	 */
	import {
		npmPackages,
		pypiPackages,
		cratesPackages,
		npmTotal,
		pypiTotal,
		cratesTotal,
		grandTotal
	} from '#lib/data/packages.js';
	import { buildShareIntent } from '#lib/shareIntent.js';
	const fmt = (n: number) => n.toLocaleString('en-US');

	const shareText = `FAF crossed 250,000 downloads on 7 December.

The last 50,000 took 34 days, the fastest 50,000 yet.

36 packages across npm, PyPI and crates.io, counted straight: PyPI without mirrors, every step labelled.

Thank you to everyone installing it, filing issues and building with it.

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/two-hundred-fifty-thousand';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>250,000 Downloads | FAF</title>
	<meta
		name="description"
		content="FAF crossed 250,000 downloads on December 7, 2026: 250,319 across 36 packages on npm, PyPI and crates.io. The last 50,000 took 34 days, the fastest yet."
	/>
	<meta property="og:title" content="250,000 Downloads | FAF" />
	<meta
		property="og:description"
		content="250,319 across 36 packages on npm, PyPI and crates.io. The fastest 50,000 yet: 34 days. Counted straight."
	/>
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta property="og:image" content="https://faf.one/blog/two-hundred-fifty-thousand-hero.png" />
	<meta name="twitter:image" content="https://faf.one/blog/two-hundred-fifty-thousand-hero.png" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / 250,000 Downloads
		</div>
		<h1>250,000 Downloads</h1>
		<p class="subtitle">The fastest 50,000 yet. Counted straight.</p>
		<div class="meta">
			<time datetime="2026-12-08">December 8, 2026</time>
			<span class="separator">&bull;</span>
			<span class="category milestone">Milestone</span>
		</div>
	</header>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> On December 7 the FAF packages crossed 250,000 downloads:
				<strong>250,319</strong> across 36 packages on npm, PyPI and crates.io. The last 50,000
				took 34 days, the fastest 50,000 yet. Thank you to everyone installing FAF, filing issues and building with it.
			</p>
		</section>

		<section class="celebration">
			<div class="big-number">250,319</div>
			<div class="big-label">
				downloads on December 7 · <a href="/downloads">faf.one/downloads</a>
			</div>
		</section>

		<section>
			<h2>Drawn to scale</h2>
			<div class="video-frame">
				<video
					src="/blog/two-hundred-fifty-thousand-curve.mp4"
					poster="/blog/two-hundred-fifty-thousand-curve-poster.png"
					controls
					muted
					playsinline
					preload="metadata"
					aria-label="12-second film: the cumulative download curve draws itself from the first package on September 16, 2025 to 250,000 on December 7, 2026, with 100k on June 20, 150k on September 25 and 200k on November 3 marked as it passes them; a plus sign grows after 250,000, and the FAF smiley grows out of the 250k point, moves above the curve and winks"
				></video>
			</div>
			<p class="caption">
				Every point is a published count: the 10,000 and 20,000 posts, then the site's download
				meter, with readings from February 27 and one a day since May 19. The notch on August 1
				is PyPI mirror traffic taken out of the count. The step on October 4 is nine shipping
				packages added to it.
			</p>
		</section>

		<section>
			<h2>The fastest 50,000 yet</h2>
			<pre class="heartbeat"><code
					>{`0    → 50k    Sep 16, 2025 → Apr 1   197 days
50k  → 100k   Apr 1 → Jun 20          80 days
100k → 150k   Jun 20 → Sep 25         97 days   Aug 1: −21,981
150k → 200k   Sep 25 → Nov 3          39 days   Oct 4: +9,319
200k → 250k   Nov 3 → Dec 7           34 days   1,478/day`}</code
				></pre>
			<p>
				The last line is like for like: the same 36 packages were counted from November 3 to
				December 7, for +50,249. Two lines carry a step. On August 1 we took PyPI mirror
				traffic out of the count, 21,981 downloads, which is why 100k to 150k took longer than
				the stretch before it. On October 4 we added nine packages that were already shipping,
				9,319 downloads to that date; take that out and 150k to 200k ran at 1,041 a day, as the
				<a href="/blog/two-hundred-thousand">200k post</a> said. The early stretches also came
				from fewer packages, as each one shipped.
			</p>
		</section>

		<section>
			<h2>Counted straight</h2>
			<pre class="heartbeat"><code
					>{`counted   2026-12-07   250,319   36 packages
npm        232,029   20 packages
PyPI        13,554    6 packages   without mirrors
crates.io    4,736   10 crates`}</code
				></pre>
			<p>
				npm and crates.io counts are as each registry reports them. PyPI is
				<code>without_mirrors</code> only, so mirror and bot traffic is left out. PyPI's public
				stats also cover only about the last 180 days, so our older Python packages are
				undercounted, and the PyPI line can go down: it read 14,589 at 200k.
			</p>
			<p>
				At the heart of it is <a href="https://github.com/Wolfe-Jam/faf-cli">faf-cli</a>, the
				free, MIT-licensed context engine. The FAF MCP servers for Claude and Grok run on it.
			</p>
		</section>

		<section>
			<h2>The numbers</h2>
			<div class="stats-grid">
				<div class="stat-card">
					<div class="stat-number">{fmt(npmTotal)}</div>
					<div class="stat-label">npm</div>
					<div class="stat-detail">{npmPackages.length} packages</div>
				</div>
				<div class="stat-card">
					<div class="stat-number">{fmt(pypiTotal)}</div>
					<div class="stat-label">PyPI</div>
					<div class="stat-detail">{pypiPackages.length} packages</div>
				</div>
				<div class="stat-card">
					<div class="stat-number">{fmt(cratesTotal)}</div>
					<div class="stat-label">crates.io</div>
					<div class="stat-detail">{cratesPackages.length} crates</div>
				</div>
			</div>
			<p class="fed-note">
				These tiles are live: {fmt(grandTotal)} today, from the same daily refresh that feeds the site
				banner. The figures above are frozen at the crossing. Every package:
				<a href="/downloads">faf.one/downloads</a>.
			</p>
		</section>

		<section>
			<h2>Try it</h2>
			<p>Paste either into your terminal or AI:</p>
			<div class="terminal-block">
				<code
					>{`bunx faf-cli auto         try it
npm i -g faf-cli          install it`}</code
				>
			</div>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions: tell us what you want to see next.</p>
			<div class="feedback-actions">
				<a href={xIntent} target="_blank" rel="noopener" class="feedback-btn">Post on X</a>
				<a
					href="https://github.com/Wolfe-Jam/faf-cli/issues/new"
					target="_blank"
					rel="noopener"
					class="feedback-btn secondary"
				>
					Tell us on GitHub
				</a>
			</div>
		</section>

		<section class="footer-note">
			<p>Built with .faf ☑️ 250k, counted straight. 🏎️</p>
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
		flex-wrap: wrap;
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
	}
	.category.milestone {
		background: #ffd700; /* literal-ok: Milestone category pill */
		color: #000; /* literal-ok: Milestone pill text, paired with its gold bg */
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
		border-left: 4px solid var(--faf-orange);
		padding: 1.25rem 1.5rem;
		border-radius: 0 8px 8px 0;
	}

	.post-content section.celebration {
		text-align: center;
		padding: 1.5rem 0 0.5rem;
	}
	.big-number {
		font-size: 4.5rem;
		font-weight: 800;
		line-height: 1;
		color: var(--faf-black);
		letter-spacing: -0.03em;
	}
	.big-label {
		margin-top: 0.6rem;
		font-size: 1rem;
		font-weight: 600;
		color: var(--faf-dark);
	}

	.video-frame {
		background: #0a0a0a; /* literal-ok: media frame behind the film */
		border-radius: 12px;
		overflow: hidden;
		max-width: 540px;
		margin: 0 auto;
	}
	.video-frame video {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
	}
	.caption {
		text-align: center;
		font-size: 0.95rem;
		font-weight: 600;
		color: var(--faf-dark);
		margin-top: 0.75rem;
	}

	.post-content code {
		padding: 0.12rem 0.4rem;
		border-radius: 4px;
		font-family: 'SF Mono', 'Fira Code', Menlo, monospace;
		font-size: 0.9em;
	}

	.heartbeat,
	.terminal-block {
		background: var(--faf-solid-bg);
		color: var(--faf-solid-fg);
		border-radius: 8px;
		padding: 1rem 1.25rem;
		overflow-x: auto;
		margin: 0 0 1rem;
	}
	.heartbeat code,
	.terminal-block code {
		display: block;
		white-space: pre;
		background: none;
		color: #00ff88;
		padding: 0;
		font-size: 0.92rem;
		line-height: 1.7;
		border: none; /* the site-wide code pill adds a hairline border */
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
		margin: 0 0 1rem;
	}
	.stat-card {
		background: var(--faf-surface);
		color: var(--faf-black);
		border: 1px solid var(--faf-border);
		border-radius: 10px;
		padding: 1.1rem;
		text-align: center;
	}
	.stat-number {
		font-size: 1.7rem;
		font-weight: 800;
	}
	.stat-label {
		font-weight: 700;
		margin-top: 0.25rem;
	}
	.stat-detail {
		font-size: 0.9rem;
		color: var(--faf-dark);
	}
	.fed-note {
		font-size: 0.95rem;
	}

	.post-content section.feedback-invite {
		margin-top: 1rem;
		padding: 1.5rem 1.35rem;
		background: var(--faf-surface);
		color: var(--faf-black);
		border-radius: 10px;
		border-left: 4px solid #ffd700; /* literal-ok: Milestone category accent border */
	}
	.feedback-invite h2 {
		margin-top: 0;
	}
	.feedback-invite p {
		margin-bottom: 1.15rem;
	}
	.feedback-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}
	.post-content a.feedback-btn {
		display: inline-flex;
		align-items: center;
		padding: 0.65rem 1.2rem;
		border-radius: 6px;
		font-size: 0.92rem;
		font-weight: 700;
		text-decoration: none;
		background: var(--faf-solid-bg);
		color: var(--faf-solid-fg);
		border: 2px solid var(--faf-solid-bg);
	}
	.post-content a.feedback-btn:hover {
		opacity: 0.85;
	}
	.post-content a.feedback-btn.secondary {
		background: transparent;
		color: var(--faf-black);
		border-color: var(--faf-black);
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
		.big-number {
			font-size: 3.2rem;
		}
		.stats-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
