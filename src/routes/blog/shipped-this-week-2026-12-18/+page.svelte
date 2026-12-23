<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	// Cloudflare Scrape Shield mangles package@version as "email" — always use NpmPkg in HTML.
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Shipped this week: seven releases

faf-cli v8.18.0 (The Jira Edition): a Jira project gets its own app type, and faf-cli's app-type table is public, so other tools read it instead of keeping a copy.

The Project Root Edition: three FAF MCP servers write a new project.faf only in a project's root folder.

bunx faf-cli@8.18.0 auto

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/shipped-this-week-2026-12-18';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>Shipped this Week — Dec 18, 2026 | FAF</title>
	<meta name="description" content="Seven releases, December 12 – 18. The headline is faf-cli v8.18.0, The Jira Edition: a Jira project gets its own app type, and the app-type table is public." />
	<meta property="og:title" content="Shipped this Week — Dec 18, 2026" />
	<meta property="og:description" content="Seven releases, December 12 – 18. The headline is faf-cli v8.18.0, The Jira Edition: a Jira project gets its own app type, and the app-type table is public." />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/shipped-this-week-2026-12-18" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/shipped-this-week-2026-12-18-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/shipped-this-week-2026-12-18-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Shipped this Week, December 18, 2026: seven releases" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@wolfe_jam" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="Shipped this Week — Dec 18, 2026" />
	<meta name="twitter:description" content="Seven releases, December 12 – 18. The headline is faf-cli v8.18.0, The Jira Edition: a Jira project gets its own app type, and the app-type table is public." />
	<meta name="twitter:image" content="https://faf.one/blog/shipped-this-week-2026-12-18-hero.png" />
	<meta name="twitter:image:alt" content="Shipped this Week, December 18, 2026: seven releases" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / Shipped this Week — Dec 18, 2026
		</div>
		<h1>Shipped this Week</h1>
		<p class="version-tag">December 12 – 18, 2026</p>
		<p class="subtitle">Three faf-cli releases, three MCP servers on one rule, and Skills on the wire in Rust.</p>
		<div class="meta">
			<time datetime="2026-12-18">December 18, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/shipped-this-week-2026-12-18-hero.png"
			alt="Shipped this Week, December 18, 2026: seven releases"
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> Seven releases this week. The one that matters most:
				<strong>faf-cli v8.18.0, The Jira Edition.</strong> A Jira project gets its own app type,
				scored on its name, goal and six W's, and faf-cli's app-type table is public, so other
				tools read it instead of keeping a copy.
			</p>
		</section>

		<section>
			<h2>The app type owns the slots</h2>
			<p>
				v8.17.0 split MCP servers into two types, read from the repo's facts. v8.18.0 added a type
				for a Jira project with no code of its own, and made the table of types and their slots
				public. The three FAF MCP servers took up faf-cli's root rule: a new project.faf goes only
				in a project's root folder, beside README.md.
			</p>
			<p>Each release was installed cold from its registry before it went on this list.</p>
		</section>

		<section>
			<h2>faf-cli</h2>
			<p class="ship-line">
				<strong>v8.18.0</strong> — The Jira Edition — A Jira project gets its own app type, scored
				on its name, goal and six W's, and faf-cli's app-type table is public, so other tools read
				it instead of keeping a copy.
				<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.18.0">Release notes</a>
			</p>
			<p class="ship-line">
				<strong>v8.17.1</strong> — <code>fetchRepoArchive</code>'s opt-in <code>fill</code> brings
				in each crate's entry files with its manifest, stays within its caps, and says what it left
				out.
				<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.17.1">Release notes</a>
			</p>
			<p class="ship-line">
				<strong>v8.17.0</strong> — The MCP Variant Edition — <code>mcp</code> narrows to
				<code>mcp-stateless</code> or <code>mcp-database</code> from the repo's facts, and for every
				type the app type owns the slots: <code>faf score</code> says when 100% is out of reach.
				<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.17.0">Release notes</a>
			</p>
			<div class="terminal-block">
				<code>bunx <NpmPkg name="faf-cli" version="8.18.0" /> auto</code>
			</div>
		</section>

		<section>
			<h2>The Project Root Edition</h2>
			<p class="ship-line">
				<strong>claude-faf-mcp v7.4.0</strong> — faf_init writes a new project.faf only in a
				project's root folder, faf_git joins the Core, and faf-cli 8.17.0 reads every stack from its
				own manifest.
			</p>
			<p class="ship-line">
				<strong>faf-mcp v4.4.0</strong> — faf_init writes project.faf in the current folder or a
				project's root folder, as faf init does; faf_claude writes Copilot's instructions; faf-cli
				8.17.0 inside.
			</p>
			<p class="ship-line">
				<strong>grok-faf-mcp v2.3.0</strong> — faf_init writes a new project.faf only in a
				project's root folder and offers faf-cli's suggestions for you to confirm; faf-cli 8.17.0
				inside.
			</p>
			<div class="terminal-block">
				<code>claude mcp add claude-faf-mcp -- bunx <NpmPkg name="claude-faf-mcp" version="7.4.0" /></code>
				<code>claude mcp add faf-mcp -- bunx <NpmPkg name="faf-mcp" version="4.4.0" /></code>
				<code>claude mcp add grok-faf-mcp -- bunx <NpmPkg name="grok-faf-mcp" version="2.3.0" /></code>
			</div>
			<p class="ship-notes"><a href="/blog/project-root-edition">Read the post</a></p>
		</section>

		<section>
			<h2>rust-faf-mcp</h2>
			<p class="ship-line">
				<strong>v0.9.2</strong> — The Your-Files-Stay-Yours Edition — <code>skills/list</code> and
				<code>skills/get</code> now answer on the wire, as the Skills extension Beta specifies.
				<a href="https://github.com/Wolfe-Jam/rust-faf-mcp/releases/tag/v0.9.2">Release notes</a>
			</p>
			<div class="terminal-block">
				<code>cargo install rust-faf-mcp</code>
			</div>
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
	.hero-image img {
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
