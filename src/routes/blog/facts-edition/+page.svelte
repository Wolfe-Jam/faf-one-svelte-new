<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: faf-cli v8.20.0 — The Facts Edition

faf check --facts tests project.faf against the repo: each fact matches, is a question for you, or is one only you can confirm.

A file can score 100% and still say Python in a TypeScript repo.
Read-only: nothing is written, and the score doesn't change.

3,743 tests · npm + Homebrew

bunx faf@latest check --facts

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/facts-edition';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>The Facts Edition - faf-cli v8.20.0 | FAF</title>
	<meta
		name="description"
		content="faf check --facts tests project.faf against the repo: each fact matches, is a question for you, or is one only you can confirm."
	/>
	<meta property="og:title" content="The Facts Edition - faf-cli v8.20.0" />
	<meta
		property="og:description"
		content="faf check --facts tests project.faf against the repo: each fact matches, is a question for you, or is one only you can confirm."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/facts-edition" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/facts-edition-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/facts-edition-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="faf-cli v8.20.0, The Facts Edition: filled is not always true. faf check --facts tests project.faf against the repo."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@wolfe_jam" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="The Facts Edition - faf-cli v8.20.0" />
	<meta
		name="twitter:description"
		content="faf check --facts tests project.faf against the repo: each fact matches, is a question for you, or is one only you can confirm."
	/>
	<meta name="twitter:image" content="https://faf.one/blog/facts-edition-hero.png" />
	<meta
		name="twitter:image:alt"
		content="faf-cli v8.20.0, The Facts Edition: filled is not always true. faf check --facts tests project.faf against the repo."
	/>
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / The Facts Edition
		</div>
		<h1>The Facts Edition</h1>
		<p class="version-tag">faf-cli v8.20.0</p>
		<p class="subtitle">
			The score counts filled slots. <code>faf check --facts</code> asks the repo whether they're true.
		</p>
		<div class="meta">
			<time datetime="2026-12-30">December 30, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/facts-edition-hero.png"
			alt="faf-cli v8.20.0, The Facts Edition: filled is not always true. faf check --facts tests project.faf against the repo."
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> <code>faf check --facts</code> tests project.faf against the repo: each
				fact matches, is a question for you, or is one only you can confirm.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> The score counts filled slots, not true ones. A project.faf could
					say Python in a TypeScript repo, or CircleCI where the repo runs GitHub Actions, and still
					score 100%.
				</p>
				<p>
					<strong>Fix.</strong> <code>--facts</code> reads the repo afresh, in memory, and compares it
					with the file, one line per fact.
				</p>
				<p>
					<strong>New state.</strong> You see which facts the repo backs, which it questions, and which
					only you can confirm. Nothing is written, and the score doesn't change.
				</p>
			</div>
			<p>A project.faf with six wrong facts, four of its lines and the summary (8.20.0):</p>
			<div class="terminal-block">
				<code>{`$ faf check --facts`}</code>
				<code>{`  ! project.main_language  Python  repo shows TypeScript`}</code>
				<code>{`  ? human_context.who      People who run MCP servers, and anyone checking…  only a person can confirm`}</code>
				<code>{`  ! stack.cicd             CircleCI  repo shows GitHub Actions`}</code>
				<code>{`  ✓ commands.build         npm run build  matches`}</code>
				<code>{``}</code>
				<code>{`  7 match · 6 to check · 1 not checked · 7 only a person can confirm`}</code>
			</div>
		</section>

		<section>
			<h2>Four answers per fact</h2>
			<ul>
				<li><strong>✓ matches:</strong> the file and the repo agree.</li>
				<li>
					<strong>! a question:</strong> the repo shows something else, or a key file isn't there.
					Detection can be wrong, so it asks; change a fact with <code>faf edit</code>.
				</li>
				<li><strong>○ not checked:</strong> detection found nothing to compare with.</li>
				<li>
					<strong>? only a person can confirm:</strong> the goal and the six W's. No repo can say who a
					project is for.
				</li>
			</ul>
		</section>

		<section>
			<h2>What it compares</h2>
			<ul>
				<li>
					<strong>The stack slots and the project type</strong>, against what detection reads from the
					repo.
				</li>
				<li>
					<strong><code>tech_stack</code></strong>, against the dependencies the manifests declare
					(package.json, pyproject.toml, requirements.txt, Cargo.toml, go.mod), by whole name.
				</li>
				<li>
					<strong><code>commands</code></strong>, in the repo's own package manager or the script's body:
					<code>npm run test</code> in a Bun repo is a question.
				</li>
				<li><strong><code>key_files</code></strong>, on disk.</li>
				<li>
					<strong>Whole words, either way round.</strong> <code>Bun (bun build) + tsc</code> matches
					<code>Bun</code>; <code>JavaScript</code> never matches <code>Java</code>, and
					<code>Django</code> never matches <code>Go</code>. TS, JS and GH read as TypeScript, JavaScript and GitHub.
				</li>
			</ul>
		</section>

		<section>
			<h2>In CI</h2>
			<p>
				A mismatch warns and exits 0. <code>--fail-on-mismatch</code> exits 1 when there's a question,
				<code>--json</code> prints the same result for a script, and <code>--strict</code> still means
				"require 100%"
				(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/370" target="_blank" rel="noopener">#370</a>).
			</p>
			<div class="terminal-block">
				<code>{`faf check --facts --fail-on-mismatch`}</code>
			</div>
		</section>

		<section>
			<h2>Try it</h2>
			<div class="terminal-block">
				<code>cd your-project   # the repo's root folder</code>
				<code>bunx <NpmPkg name="faf" version="8.20.0" /> check --facts</code>
				<code>npx --yes <NpmPkg name="faf" version="8.20.0" /> check --facts   # with Node</code>
			</div>
			<p class="muted-note">
				No project.faf yet? Run <code>bunx <NpmPkg name="faf" version="latest" /></code> first: it writes one and scores it. If you're
				on latest, just use <code>bunx faf</code>. Or install it:
				<code>npm i -g <NpmPkg name="faf" version="8.20.0" /></code>. Homebrew has 8.20.0 too.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li><strong>Version:</strong> 8.20.0 (December 30, 2026)</li>
				<li>
					<strong>Packages:</strong> <code>faf-cli</code> and <code>faf</code> on npm (same build, with
					provenance) · Homebrew
				</li>
				<li><strong>Tests:</strong> 3,743 passing; Windows nightly green on Node 22 and 24</li>
				<li>
					<strong>Docs:</strong>
					<a href="https://docs.faf.one/scoring" target="_blank" rel="noopener">scoring</a>
					(Is it true? <code>faf check --facts</code>)
				</li>
				<li>
					<strong>Notes:</strong>
					<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.20.0" target="_blank" rel="noopener">v8.20.0</a>
				</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions — guide the next version. Tell us where a fact was asked that shouldn't be.</p>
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
			<p>Built with .faf ☑️ Every fact, checked against the repo. 🏎️</p>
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
		border-left: 4px solid #00b8b8; /* literal-ok: Release category accent border */
		padding: 1.25rem 1.5rem;
		border-radius: 0 8px 8px 0;
	}
	.intro .lead + .lead {
		margin-top: 1rem;
	}
	.lead .plain-label {
		margin: 0 0 0.85rem;
		font-size: 0.82rem;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--faf-black);
	}
	.plain-english p {
		margin: 0 0 0.85rem;
	}
	.plain-english p:last-child {
		margin-bottom: 0;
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

	.muted-note {
		font-size: 0.95rem;
		color: var(--faf-dark);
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
