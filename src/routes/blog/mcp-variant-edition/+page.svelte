<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: faf-cli v8.17.0 — The MCP Variant Edition

An MCP server's type now comes from its facts.

No database → mcp-stateless (15 slots)
A database driver → mcp-database (17 slots)
When 100% is out of reach, faf score says why.

3,395 tests · npm + Homebrew

bunx faf@8.17.0 auto

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/mcp-variant-edition';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>The MCP Variant Edition - faf-cli v8.17.0 | FAF</title>
	<meta
		name="description"
		content="mcp narrows to mcp-stateless or mcp-database from the repo's facts, and for every type the app type owns the slots: faf score says when 100% is out of reach."
	/>
	<meta property="og:title" content="The MCP Variant Edition - faf-cli v8.17.0" />
	<meta
		property="og:description"
		content="An MCP server's type now comes from its facts: mcp-stateless or mcp-database, each counting only its own slots."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/mcp-variant-edition" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/mcp-variant-edition-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/mcp-variant-edition-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="faf-cli v8.17.0, The MCP Variant Edition: mcp narrows to a variant from the facts."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="The MCP Variant Edition - faf-cli v8.17.0" />
	<meta
		name="twitter:description"
		content="An MCP server's type now comes from its facts: mcp-stateless or mcp-database, each counting only its own slots."
	/>
	<meta name="twitter:image" content="https://faf.one/blog/mcp-variant-edition-hero.png" />
	<meta
		name="twitter:image:alt"
		content="faf-cli v8.17.0, The MCP Variant Edition: mcp narrows to a variant from the facts."
	/>
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / The MCP Variant Edition
		</div>
		<h1>The MCP Variant Edition</h1>
		<p class="version-tag">faf-cli v8.17.0</p>
		<p class="subtitle">
			An MCP server with no database and one with a database don't need the same facts. faf now reads
			which one yours is, and counts only the slots that type needs.
		</p>
		<div class="meta">
			<time datetime="2026-12-13">December 13, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/mcp-variant-edition-hero.png"
			alt="faf-cli v8.17.0, The MCP Variant Edition: mcp narrows to a variant from the facts."
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> <code>mcp</code> narrows to <code>mcp-stateless</code> or
				<code>mcp-database</code> from the repo's facts, and for every type the app type owns the slots:
				<code>faf score</code> says when 100% is out of reach.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> Every MCP server was typed <code>mcp</code>, and <code>mcp</code>
					asked for a database and a connection. A server with no database could only reach 100% if
					someone wrote <code>slotignored</code> into those slots by hand, and a hand-written
					<code>slotignored</code> could hide a slot that did matter.
				</p>
				<p>
					<strong>Fix.</strong> faf reads the database facts from the manifest's runtime dependencies,
					and only the app type decides which slots count.
				</p>
				<p>
					<strong>New state.</strong> No database: <code>mcp-stateless</code>, 15 slots. A database
					driver: <code>mcp-database</code>, 17 slots, with the database filled from the fact. And when
					something you typed keeps the score below 100%, faf names it.
				</p>
			</div>
			<p>Two made-up servers on the published 8.17.0:</p>
			<div class="terminal-block">
				<code>{`$ bunx faf auto        # acme-mcp: the MCP SDK, no database`}</code>
				<code>{`type: mcp-stateless  # found: MCP SDK signal + mcp-stateless: no database in package.json`}</code>
				<code>{`$ bunx faf auto        # acme-db-mcp: the MCP SDK and pg`}</code>
				<code>{`type: mcp-database  # found: MCP SDK signal + mcp-database: pg in package.json`}</code>
			</div>
		</section>

		<section>
			<h2>Two variants, from the facts</h2>
			<ul>
				<li>
					<strong>Read from what the server runs with</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/338" target="_blank" rel="noopener">#338</a>).
					A database driver, client or ORM among a manifest's runtime dependencies makes it
					<code>mcp-database</code>; none makes it <code>mcp-stateless</code>. Dev and test dependencies
					don't count. faf reads package.json, pyproject.toml, setup.py, Pipfile, requirements.txt,
					Cargo.toml, go.mod, pom.xml, Gradle, .csproj and Package.swift.
				</li>
				<li>
					<strong>More MCP servers found:</strong> from the v2 TypeScript SDK
					(<code>@modelcontextprotocol/server</code>) and from Rust's <code>rmcp</code> with its
					<code>server</code> feature. A program that uses <code>rmcp</code> only as a client is not a
					server.
				</li>
				<li>
					<strong>It never guesses backwards.</strong> A database that appears later moves
					<code>mcp-stateless</code> to <code>mcp-database</code>. faf never moves a server back to
					stateless, because a database no manifest names (<code>node:sqlite</code>, a cloud store) is
					yours to state. With no manifest faf reads, the type stays <code>mcp</code>.
				</li>
			</ul>
		</section>

		<section>
			<h2>The app type owns the slots</h2>
			<ul>
				<li>
					<strong><code>slotignored</code> comes only from the app type.</strong> One written by hand
					into a slot your type counts is opened again by <code>faf auto</code>, filled from the repo when
					there is a fact. Until then <code>faf score</code> says so:
					<code>stack.database says slotignored, but mcp-database counts it</code>.
				</li>
				<li>
					<strong><code>faf edit project.type</code> sets the slots</strong> for the new type: the ones
					it counts open, the ones it leaves out are marked, and real values stay.
				</li>
				<li>
					<strong>A database driver is a fact for every type</strong>, not only the ORMs faf knew
					before.
				</li>
				<li>
					<strong>The score itself is unchanged.</strong> The scoring kernel counts what the file says,
					so every FAF app gives the same number for the same file.
				</li>
			</ul>
		</section>

		<section>
			<h2>When 100% is out of reach</h2>
			<p>
				Words typed into a slot your type counts (<code>None</code>, <code>N/A</code>) count as empty,
				and faf never writes over your words without a fact from the repo. So <code>faf score</code>
				says what caps the score, and the ways out:
			</p>
			<div class="terminal-block">
				<code>{`$ bunx faf score`}</code>
				<code>{`94% is the highest score possible while these stay: stack.hosting 'None'.`}</code>
				<code>Fix it yourself, ask your AI, or report it to team<span>@</span>faf.one</code>
			</div>
		</section>

		<section>
			<h2>For library users</h2>
			<ul>
				<li>
					<strong><code>fetchRepoArchive</code> mode B</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/337" target="_blank" rel="noopener">#337</a>).
					An opt-in <code>fill</code>: when the read budget cuts a read short, the package manifests it
					didn't reach are fetched at the same commit and named in <code>filled</code>.
					<code>truncated</code> stays set, because the rest of the repo was not read.
				</li>
			</ul>
		</section>

		<section>
			<h2>Try it</h2>
			<div class="terminal-block">
				<code>bunx <NpmPkg name="faf" version="8.17.0" /> --version</code>
				<code>cd your-project   # the repo's root folder</code>
				<code>bunx <NpmPkg name="faf" version="8.17.0" /> auto</code>
				<code>bunx <NpmPkg name="faf" version="8.17.0" /> score</code>
			</div>
			<p class="muted-note">
				With Node: <code>npx --yes <NpmPkg name="faf-cli" version="8.17.0" /> auto</code>. Or install it:
				<code>npm i -g <NpmPkg name="faf" version="8.17.0" /></code>, then <code>faf auto</code>.
				Homebrew has 8.17.0 too. A red or yellow score on a new repo is normal: the goal and six W's are
				yours to confirm in <code>faf go</code>. Read <code># found:</code> in <code>project.faf</code>
				to see why the project got its type.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li><strong>Version:</strong> 8.17.0 (December 13, 2026)</li>
				<li>
					<strong>Packages:</strong> <code>faf-cli</code> and <code>faf</code> on npm (same build, with
					provenance) · Homebrew
				</li>
				<li><strong>Tests:</strong> 3,395 passing; Windows nightly green</li>
				<li>
					<strong>Docs:</strong>
					<a href="https://docs.faf.one/scoring" target="_blank" rel="noopener">scoring</a>
					(app types, MCP servers, when 100% is out of reach)
				</li>
				<li>
					<strong>Notes:</strong>
					<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.17.0" target="_blank" rel="noopener">v8.17.0</a>
				</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>
				Questions, nits, suggestions — guide the next version. Tell us where faf read your MCP server's
				type wrong.
			</p>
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
			<p>Built with .faf ☑️ mcp-stateless or mcp-database, read from the facts. 🏎️</p>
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
