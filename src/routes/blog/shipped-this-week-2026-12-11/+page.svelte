<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	// Cloudflare Scrape Shield mangles package@version as "email" — always use NpmPkg in HTML.
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Shipped this week: three faf-cli editions

v8.16.0 (The Root Edition): project.faf is created only in the repo's root folder, and its language and type come from the code itself.

v8.15.0 (Every Command): build, test and lint commands from what the repo declares.
v8.14.0 (Every Stack): name, type and description from each stack's own manifest.

Plus 250,000 downloads.

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/shipped-this-week-2026-12-11';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>Shipped this Week — Dec 11, 2026 | FAF</title>
	<meta name="description" content="Three faf-cli releases, December 5 – 11. The headline: v8.16.0, The Root Edition: project.faf is created only in the repo's root folder." />
	<meta property="og:title" content="Shipped this Week — Dec 11, 2026" />
	<meta property="og:description" content="Three faf-cli releases, December 5 – 11. The headline: v8.16.0, The Root Edition: project.faf is created only in the repo's root folder." />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/shipped-this-week-2026-12-11" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/shipped-this-week-2026-12-11-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/shipped-this-week-2026-12-11-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Shipped this Week, December 11, 2026: three faf-cli releases" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="Shipped this Week — Dec 11, 2026" />
	<meta name="twitter:description" content="Three faf-cli releases, December 5 – 11. The headline: v8.16.0, The Root Edition: project.faf is created only in the repo's root folder." />
	<meta name="twitter:image" content="https://faf.one/blog/shipped-this-week-2026-12-11-hero.png" />
	<meta name="twitter:image:alt" content="Shipped this Week, December 11, 2026: three faf-cli releases" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / Shipped this Week — Dec 11, 2026
		</div>
		<h1>Shipped this Week</h1>
		<p class="version-tag">December 5 – 11, 2026</p>
		<p class="subtitle">Three faf-cli editions, one after another.</p>
		<div class="meta">
			<time datetime="2026-12-11">December 11, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/shipped-this-week-2026-12-11-hero.png"
			alt="Shipped this Week, December 11, 2026: three faf-cli releases"
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> Three faf-cli releases this week. The one that matters most:
				<strong>v8.16.0, The Root Edition.</strong> project.faf is created only in the repo's root
				folder, and its language and type come from the code itself.
			</p>
		</section>

		<section>
			<h2>Every stack, every command, one root</h2>
			<p>
				v8.14.0 taught faf-cli to read every stack's own manifest for its name, type and description,
				the way it always read package.json. v8.15.0 took the build, test and lint commands from what
				the repo declares, run with its own tools. v8.16.0 then put project.faf in one place, the
				repo's root folder beside the README, and reads the language and type from the code.
			</p>
			<p>
				Each release was installed cold from npm before it went on this list.
			</p>
		</section>

		<section>
			<h2>faf-cli</h2>
			<p class="ship-line">
				<strong>v8.16.0</strong> — The Root Edition — project.faf is created only in the repo's root
				folder, and its language and type come from the code itself.
				<a href="/blog/root-edition">Read the post</a>
			</p>
			<p class="ship-line">
				<strong>v8.15.0</strong> — The Every Command Edition — Every stack faf-cli reads now gets its
				build, test and lint commands from what the repo declares, run with its own tools.
				<a href="/blog/every-stack-every-command">Read the post</a>
			</p>
			<p class="ship-line">
				<strong>v8.14.0</strong> — The Every Stack Edition — Python repos, and every stack faf-cli
				reads, now take their name, type and description from what their own manifest declares, the
				way package.json always did.
				<a href="/blog/every-stack-every-command">Read the post</a>
			</p>
			<div class="terminal-block">
				<code>npm install -g <NpmPkg name="faf-cli" version="8.16.0" /></code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.16.0">Release notes</a>
			</p>
		</section>

		<section>
			<h2>Also this week</h2>
			<p class="ship-line">
				<strong>250,000 downloads</strong> — across 36 packages on npm, PyPI and crates.io, crossed on
				December 7. <a href="/blog/two-hundred-fifty-thousand">Read the post</a>
			</p>
			<p class="ship-line">
				<strong>The blog, in two columns</strong> — Shipped and Stories side by side, flowing like a
				newspaper, and a new <a href="/blog#write">Write</a> section on how to send us a post.
			</p>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions — guide the next version. Tell us what you want to see.</p>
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
			<p>Built with .faf ☑️ Every release, every week. 🏎️</p>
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

	.version-tag {
		color: var(--faf-black);
		font-weight: 700;
		font-size: 1rem;
		margin: 0 0 0.5rem;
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
		color: #fff; /* literal-ok: Release pill text, paired with its category bg */
	}
	.category.release {
		background: #00b8b8; /* literal-ok: Release category colour */
	}

	.hero-image {
		margin: -1rem -1rem 2rem -1rem;
		border-radius: 12px;
		overflow: hidden;
	}
	.hero-image img,
	.hero-image video {
		width: 100%;
		height: auto;
		display: block;
	}

	/* The site-wide section rule adds 96px top and bottom; short sections need none. */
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
		border-left: 4px solid #00b8b8; /* literal-ok: Release category accent border */
		padding: 1.25rem 1.5rem;
		border-radius: 0 8px 8px 0;
	}

	.post-content code {
		padding: 0.12rem 0.4rem;
		border-radius: 4px;
		font-family: 'SF Mono', 'Fira Code', Menlo, monospace;
		font-size: 0.9em;
	}

	.terminal-block {
		background: var(--faf-solid-bg);
		border-radius: 8px;
		padding: 1.25rem 1.5rem;
		margin: 1.25rem 0;
		overflow-x: auto;
	}
	.terminal-block code {
		display: block;
		background: none;
		border: none; /* the site-wide code pill adds a hairline border */
		color: #00ff88; /* literal-ok: terminal-green inside the solid terminal block */
		font-size: 0.9rem;
		line-height: 1.7;
		padding: 0;
		white-space: pre;
	}

	.ship-line {
		margin: 0 0 0.6rem;
	}
	.ship-notes {
		margin-top: 0.4rem;
	}
	.ship-para {
		margin: 0.25rem 0 0.6rem;
	}
	.rule-list,
	.patch-list {
		margin: 0 0 1rem;
		padding-left: 1.4rem;
		line-height: 1.75;
	}
	.patch-list li {
		margin-bottom: 0.35rem;
	}
	/* section-qualified: the post-wide `.post-content section { padding: 0 }` would win otherwise. */
	.post-content section.feedback-invite {
		margin-top: 1rem;
		padding: 1.5rem 1.35rem;
		background: var(--faf-section-alt);
		color: var(--faf-black);
		border-radius: 10px;
		border-left: 4px solid #00b8b8; /* literal-ok: Release category accent border */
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
		border: 2px solid var(--faf-black);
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
