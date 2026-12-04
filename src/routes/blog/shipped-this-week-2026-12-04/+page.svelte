<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	// Cloudflare Scrape Shield mangles package@version as "email" — always use NpmPkg in HTML.
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Shipped these two weeks: every repo, same bytes

faf-cli 8.13.0 (The Every Repo Edition): faf auto knows Cargo workspaces and Agent Plugins, and AGENTS.md carries the release gate and the CI checks.

faf-mcp 4.3.0 + claude-faf-mcp 7.3.1 (The Same Bytes Edition): the MCP servers write what faf export and faf sync write.

Plus taf-git 3.0, slash-tokens 1.8.2, rust-faf-mcp 0.9.1 and faf-wasm-core 1.2.2.

17 releases, 7 apps, Nov 21 – Dec 4.

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/shipped-this-week-2026-12-04';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>Shipped this Week — Dec 4, 2026 | FAF</title>
	<meta name="description" content="17 releases across 7 apps over two weeks, November 21 – December 4. The headline: faf-cli 8.13.0, The Every Repo Edition, then The Same Bytes Edition for the MCP servers." />
	<meta property="og:title" content="Shipped this Week — Dec 4, 2026" />
	<meta property="og:description" content="17 releases across 7 apps over two weeks, November 21 – December 4. The headline: faf-cli 8.13.0, The Every Repo Edition, then The Same Bytes Edition for the MCP servers." />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/shipped-this-week-2026-12-04" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/shipped-this-week-2026-12-04-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/shipped-this-week-2026-12-04-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Shipped this Week, two weeks to December 4, 2026: 17 releases across 7 apps" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="Shipped this Week — Dec 4, 2026" />
	<meta name="twitter:description" content="17 releases across 7 apps over two weeks, November 21 – December 4. The headline: faf-cli 8.13.0, The Every Repo Edition, then The Same Bytes Edition for the MCP servers." />
	<meta name="twitter:image" content="https://faf.one/blog/shipped-this-week-2026-12-04-hero.png" />
	<meta name="twitter:image:alt" content="Shipped this Week, two weeks to December 4, 2026: 17 releases across 7 apps" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / Shipped this Week — Dec 4, 2026
		</div>
		<h1>Shipped this Week</h1>
		<p class="version-tag">Two weeks: November 21 – December 4, 2026</p>
		<p class="subtitle">Thanksgiving took a Friday, so this one covers two weeks.</p>
		<div class="meta">
			<time datetime="2026-12-04">December 4, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<video
			src="/blog/shipped-this-week-2026-12-04-hero.mp4"
			poster="/blog/shipped-this-week-2026-12-04-hero.png"
			autoplay
			loop
			muted
			playsinline
			width="1200"
			height="630"
			aria-label="Shipped this Week, November 21 to December 4: three columns of releases, each dropping in on the date it shipped, to 17 across 7 apps."
		></video>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> 17 releases across 7 apps in two weeks. The one that matters most:
				<strong>faf-cli 8.13.0, The Every Repo Edition.</strong> Then The Same Bytes Edition: the MCP
				servers now write what faf-cli writes.
			</p>
		</section>

		<section>
			<h2>Every repo, same bytes</h2>
			<p>
				faf-cli 8.13.0 reads two more kinds of repo, Cargo workspaces and Agent Plugins, and the
				AGENTS.md it writes now says what runs before a release and in CI. faf-mcp 4.3.0 and
				claude-faf-mcp 7.3.1 then took faf-cli's finder, reader, names and writers, so the files an MCP
				server writes match <code>faf export</code> and <code>faf sync</code>.
			</p>
			<p>
				The latest release of each app below was installed cold from its registry before it went on
				this list.
			</p>
		</section>

		<section>
			<h2>faf-cli</h2>
			<p class="ship-line">
				<strong>v8.13.2</strong> — project.html no longer carries this machine's path, a linked
				project.faf keeps its own name, and <code>faf taf setup</code> writes taf-git 3.0.2.
			</p>
			<p class="ship-line">
				<strong>v8.13.1</strong> — Tools that write through the library can name the facts file the
				way <code>faf export</code> does.
			</p>
			<p class="ship-line">
				<strong>v8.13.0</strong> — The Every Repo Edition — faf auto knows Cargo workspaces and Agent
				Plugins, and AGENTS.md carries the release gate and the CI checks.
				<a href="/blog/every-repo-edition">Read the post</a>
			</p>
			<p class="ship-line">
				<strong>v8.12.0</strong> — The One Source Edition — Every agent file keeps to its lane:
				project.faf holds the facts, AGENTS.md instructs, and CLAUDE.md imports it.
				<a href="/blog/one-source-edition">Read the post</a>
			</p>
			<p class="ship-line">
				<strong>v8.11.1</strong> — <code>faf taf setup</code> writes taf-git 3.0.0, and faf-cli
				releases now publish to npm from GitHub Actions.
			</p>
			<p class="ship-line">
				<strong>v8.11.0</strong> — The Project Facts Edition — The six W's now reach every agent:
				AGENTS.md points to project.faf, and CLAUDE.md, GEMINI.md, .cursorrules, Copilot and llms.txt
				carry them, one rule, one line each.
				<a href="/blog/project-facts-edition">Read the post</a>
			</p>
			<div class="terminal-block">
				<code>npm install -g <NpmPkg name="faf-cli" version="8.13.2" /></code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.13.2">Release notes</a>
			</p>
		</section>

		<section>
			<h2>faf-mcp</h2>
			<p class="ship-line">
				<strong>v4.3.0</strong> — The Same Bytes Edition — faf-mcp as faf-cli's twin: same finder,
				reader, names and writers.
			</p>
			<div class="terminal-block">
				<code>npx --yes <NpmPkg name="faf-mcp" version="4.3.0" /></code>
			</div>
			<p class="ship-notes"><a href="/blog/mcp-same-bytes">Read the post</a></p>
		</section>

		<section>
			<h2>claude-faf-mcp</h2>
			<p class="ship-line">
				<strong>v7.3.1</strong> — The Same Bytes Edition — claude-faf-mcp as faf-cli's twin: same
				finder, reader, names and writers.
				<a href="/blog/mcp-same-bytes">Read the post</a>
			</p>
			<p class="ship-line">
				<strong>v7.2.2</strong> — <code>faf_init</code>'s force overwrite keeps its backup through
				faf-cli's own replace path (faf-cli ^8.10.1); the docs drop the unmeasured "30 seconds".
				<a href="/blog/claude-faf-mcp-explained">Read the post</a>
			</p>
			<div class="terminal-block">
				<code>claude mcp add claude-faf-mcp -- npx --yes <NpmPkg name="claude-faf-mcp" version="7.3.1" /></code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/claude-faf-mcp/releases/tag/v7.3.1">Release notes</a>
			</p>
		</section>

		<section>
			<h2>taf-git</h2>
			<p class="ship-line">
				<strong>v3.0.2</strong> — JUnit receipts count every test, including tests with a
				<code>&gt;</code> in their name.
			</p>
			<p class="ship-line">
				<strong>v3.0.1</strong> — A first run with no <code>.taf</code> now starts one instead of
				stopping.
			</p>
			<p class="ship-line">
				<strong>v3.0.0</strong> — The Standalone Edition — faf-taf-git is now taf-git: the same
				receipts, under a name of its own.
			</p>
			<p class="ship-para">
				Using <code>receipt.yml</code>? Change your <code>uses:</code> line to
				<code>Wolfe-Jam/taf-git/.github/workflows/receipt.yml@v3.0.0</code>. GitHub forwards the old
				repo name for actions, git and web links, but not for reusable workflows.
			</p>
			<p class="ship-line">
				<strong>faf-taf-git v2.7.1</strong> — A test job that fails before its tests report now gets a
				FAILED receipt, with zero counts.
			</p>
			<div class="terminal-block">
				<code>npm install -g <NpmPkg name="taf-git" version="3.0.2" /></code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/taf-git/releases/tag/v3.0.2">Release notes</a>
			</p>
		</section>

		<section>
			<h2>slash-tokens</h2>
			<p class="ship-line">
				<strong>v1.8.2</strong> — The Merge Gate Edition — Every price re-checked against the
				providers' own pages on 2026-11-20: OpenAI's long-context rates, five context windows, and
				retired models marked deprecated.
			</p>
			<div class="terminal-block">
				<code>npm install -g <NpmPkg name="slash-tokens" version="1.8.2" /></code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/slash-tokens/releases/tag/v1.8.2">Release notes</a>
			</p>
		</section>

		<section>
			<h2>rust-faf-mcp</h2>
			<p class="ship-line">
				<strong>v0.9.1</strong> — The Your-Files-Stay-Yours Edition — rmcp 3.10.0 clears three rmcp
				security advisories (RUSTSEC-2026-0457, 0461, 0462); this server runs over stdio and never
				compiled the affected code.
			</p>
			<div class="terminal-block">
				<code>cargo install rust-faf-mcp --version 0.9.1</code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/rust-faf-mcp/blob/main/CHANGELOG.md">Changelog</a>
			</p>
		</section>

		<section>
			<h2>faf-wasm-core</h2>
			<p class="ship-line">
				<strong>v1.2.2</strong> — faf-wasm-core now loads in Node.
			</p>
			<p class="ship-line">
				<strong>v1.2.1</strong> — <code>cascade.wasm</code> gains the <code>find_section</code>
				export; scores are unchanged.
			</p>
			<div class="terminal-block">
				<code>npm install <NpmPkg name="faf-wasm-core" version="1.2.2" /></code>
			</div>
			<p class="ship-notes">
				<a href="https://github.com/Wolfe-Jam/faf-wasm-core/releases/tag/v1.2.2">Release notes</a>
			</p>
		</section>

		<section>
			<h2>Thank you</h2>
			<p>FAF is over 245,000 downloads. Every install, star and comment helps.</p>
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
