<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: faf-cli v8.14.0 + v8.15.0 — The Every Stack and Every Command Editions

Your repo already says what it is. faf now reads it, on every stack.

Name, type and description from the stack's own manifest.
Build, test and lint commands, run with its own tools: uv run pytest, ./mvnw test, dotnet test.

3,139 tests · npm + Homebrew

npx faf-cli@8.15.0 auto

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/every-stack-every-command';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>The Every Stack and Every Command Editions - faf-cli v8.14.0 · v8.15.0 | FAF</title>
	<meta
		name="description"
		content="Every stack faf-cli reads now takes its name, type and description from its own manifest, and gets its build, test and lint commands from what the repo declares, run with its own tools."
	/>
	<meta property="og:title" content="The Every Stack and Every Command Editions - faf-cli v8.14.0 · v8.15.0" />
	<meta
		property="og:description"
		content="Name, type and description from the stack's own manifest. Build, test and lint commands, run with its own tools."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/every-stack-every-command" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/every-stack-every-command-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/every-stack-every-command-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="faf-cli v8.14.0 and v8.15.0, The Every Stack and Every Command Editions: every stack read from what it declares."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="The Every Stack and Every Command Editions - faf-cli v8.14.0 · v8.15.0" />
	<meta
		name="twitter:description"
		content="Name, type and description from the stack's own manifest. Build, test and lint commands, run with its own tools."
	/>
	<meta name="twitter:image" content="https://faf.one/blog/every-stack-every-command-hero.png" />
	<meta
		name="twitter:image:alt"
		content="faf-cli v8.14.0 and v8.15.0, The Every Stack and Every Command Editions: every stack read from what it declares."
	/>
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / Every Stack, Every Command
		</div>
		<h1>The Every Stack and Every Command Editions</h1>
		<p class="version-tag">faf-cli v8.14.0 · v8.15.0</p>
		<p class="subtitle">
			Two releases, one idea: your repo already says what it is and how to build it. faf-cli now
			reads that on every stack, not only package.json.
		</p>
		<div class="meta">
			<time datetime="2026-12-07">December 7, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/every-stack-every-command-hero.png"
			alt="faf-cli v8.14.0 and v8.15.0, The Every Stack and Every Command Editions: every stack read from what it declares."
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> <strong>v8.14.0, The Every Stack Edition:</strong> Python repos, and
				every stack faf-cli reads, now take their name, type and description from what their own
				manifest declares, the way package.json always did.
				<strong>v8.15.0, The Every Command Edition:</strong> Every stack faf-cli reads now gets its
				build, test and lint commands from what the repo declares, run with its own tools.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> A JavaScript repo came out right: its package.json gave faf the
					name, the description and the scripts. Most other repos were named after their folder, and
					their commands were <code>npm run</code> lines or nothing, even in a Python or Java project.
				</p>
				<p>
					<strong>Fix.</strong> faf reads each stack's own files: pyproject.toml, Cargo.toml, pom.xml,
					a .csproj, a .gemspec, Package.swift, pubspec.yaml, and the tools the repo commits (a
					lockfile, <code>mvnw</code>, a tox config, a Gemfile).
				</p>
				<p>
					<strong>New state.</strong> A Python repo using uv gets <code>uv run pytest</code>; a Maven
					repo with a wrapper gets <code>./mvnw test</code>; a .NET solution gets
					<code>dotnet test</code>. Those commands reach <code>project.faf</code>, and AGENTS.md from
					there, so an agent runs the repo's tools, not a guess.
				</p>
			</div>
			<p>A made-up Python repo with uv, hatchling and Ruff, on the published 8.15.0:</p>
			<div class="terminal-block">
				<code>{`$ npx faf-cli auto`}</code>
				<code>{` `}</code>
				<code>{`project:`}</code>
				<code>{`  name: acme-tools`}</code>
				<code>{`  main_language: Python`}</code>
				<code>{`  type: library  # found: pyproject.toml declares package acme-tools, no scripts`}</code>
				<code>{`commands:`}</code>
				<code>{`  test: uv run pytest`}</code>
				<code>{`  build: uv build`}</code>
				<code>{`  lint: uv run ruff check .`}</code>
			</div>
		</section>

		<section>
			<h2>Every Stack: v8.14.0</h2>
			<ul>
				<li>
					<strong>Python, read from what it declares.</strong> pyproject.toml, setup.cfg, setup.py
					(read as text, never run), requirements files and Pipfile give the name, the type (MCP
					server, backend, CLI, data-science or library, each with a <code># found:</code>), the
					runtime as declared, the package manager, the build backend and PyPI as hosting. Trove
					classifiers suggest <code>who</code>, <code>when</code> and <code>what</code>.
				</li>
				<li>
					<strong>Every stack names the project from its manifest</strong>, not the folder:
					Cargo.toml, pubspec.yaml, go.mod, .csproj, pom.xml and Gradle, .gemspec, Package.swift
					and build.zig.zon. Their descriptions are suggested for the goal and <code>what</code>,
					written only when you confirm them in <code>faf go</code>.
				</li>
				<li>
					<strong>A root that only groups its members is named by a member:</strong> a Maven parent
					or a workspace root takes the member named like the repo, or the one its name points to
					(<code>guava-parent</code> → guava). Generator defaults such as Spring Initializr's
					<code>demo</code> are not read as the project's name.
				</li>
				<li>
					<strong>Every number reads as written:</strong> <code>2026.10</code> stays
					<code>2026.10</code> in AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules, Copilot's
					instructions and project.html.
				</li>
			</ul>
		</section>

		<section>
			<h2>Every Command: v8.15.0</h2>
			<p>Made-up repos, one per stack, on the published 8.15.0:</p>
			<div class="table-wrap">
				<table>
					<thead>
						<tr><th>The repo declares</th><th>faf writes</th></tr>
					</thead>
					<tbody>
						<tr><td>package.json, <code>packageManager: pnpm</code></td><td><code>pnpm run build</code><br /><code>pnpm run test</code><br /><code>pnpm run lint</code></td></tr>
						<tr><td>pyproject.toml, uv.lock, Ruff</td><td><code>uv build</code><br /><code>uv run pytest</code><br /><code>uv run ruff check .</code></td></tr>
						<tr><td>pom.xml with <code>mvnw</code></td><td><code>./mvnw package</code><br /><code>./mvnw test</code></td></tr>
						<tr><td>Gradle with <code>gradlew</code></td><td><code>./gradlew build</code><br /><code>./gradlew test</code></td></tr>
						<tr><td>a .sln and a test project</td><td><code>dotnet build Acme.sln</code><br /><code>dotnet test Acme.sln</code></td></tr>
						<tr><td>a .gemspec and a Gemfile with rspec and rubocop</td><td><code>gem build</code><br /><code>bundle exec rspec</code><br /><code>bundle exec rubocop</code></td></tr>
						<tr><td>Package.swift with a test target</td><td><code>swift build</code><br /><code>swift test</code></td></tr>
						<tr><td>pubspec.yaml, test/, analysis_options.yaml</td><td><code>dart test</code><br /><code>dart analyze</code></td></tr>
					</tbody>
				</table>
			</div>
			<ul>
				<li>
					<strong>Only what the repo declares.</strong> tox or nox when configured, else pytest;
					Ruff only when configured; <code>dotnet test</code> only with a test project; rubocop only
					when the project depends on it directly.
				</li>
				<li>
					<strong>A Makefile target counts by its whole name.</strong> <code>make build-constraints</code>
					is not the build.
				</li>
				<li>
					<strong>faf's git checks keep their answer on a busy machine.</strong> Under Bun, a program that
					exits quickly could come back with empty output on a loaded machine (16 of 8,000 runs in a
					test), and faf read the empty text as git's answer. The output now goes through files and is read
					back after git exits (0 of 8,000).
				</li>
			</ul>
		</section>

		<section>
			<h2>Try it</h2>
			<div class="terminal-block">
				<code>npx --yes <NpmPkg name="faf-cli" version="8.15.0" /> --version</code>
				<code>cd your-project</code>
				<code>npx --yes <NpmPkg name="faf-cli" version="8.15.0" /> auto             # project.faf, with commands</code>
				<code>npx --yes <NpmPkg name="faf-cli" version="8.15.0" /> export --agents  # AGENTS.md</code>
			</div>
			<p class="muted-note">
				A red or yellow score on a new repo is normal: the goal and six W's are yours to confirm in
				<code>faf go</code>. Read <code># found:</code> in <code>project.faf</code> to see why the
				project got its type. Or install it: <code>npm i -g <NpmPkg name="faf" version="8.15.0" /></code>,
				then <code>faf auto</code>. Homebrew has 8.15.0 too.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li><strong>Versions:</strong> 8.14.0 (December 6, 2026) · 8.15.0 (December 7, 2026)</li>
				<li>
					<strong>Packages:</strong> <code>faf-cli</code> and <code>faf</code> on npm (same build) ·
					Homebrew
				</li>
				<li><strong>Tests:</strong> 3,139 passing; Windows nightly green on Node 22 and 24</li>
				<li>
					<strong>Docs:</strong>
					<a href="https://docs.faf.one/stacks" target="_blank" rel="noopener">docs.faf.one/stacks</a>
					(what each stack is read from, and its commands)
				</li>
				<li>
					<strong>Notes:</strong>
					<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.14.0" target="_blank" rel="noopener">v8.14.0</a>
					·
					<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.15.0" target="_blank" rel="noopener">v8.15.0</a>
				</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions — guide the next version. Tell us which stack to read better next.</p>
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
			<p>Built with .faf ☑️ Every stack, read from what it declares. 🏎️</p>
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

	.table-wrap {
		overflow-x: auto;
		margin: 1.25rem 0 1.5rem;
	}
	.post-content table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.95rem;
		background: var(--faf-surface);
		color: var(--faf-black);
	}
	.post-content th {
		text-align: left;
		background: var(--faf-section-alt);
		color: var(--faf-black);
		padding: 0.6rem 0.75rem;
		border-bottom: 1px solid var(--faf-border);
	}
	.post-content td code {
		white-space: nowrap;
	}
	.post-content td {
		padding: 0.55rem 0.75rem;
		line-height: 1.9;
		border-bottom: 1px solid var(--faf-border);
		vertical-align: top;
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
