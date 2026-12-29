<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: faf-cli v8.19.0 — The One Word Edition

Type faf in any project: it writes project.faf from the repo, scores it, and asks if you'd like to take it to 100%.

A tie between two values is noted on the line, and faf go asks you.
A file name alone no longer sets a stack fact.

3,702 tests · npm + Homebrew

bunx faf

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/one-word-edition';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>The One Word Edition - faf-cli v8.19.0 | FAF</title>
	<meta
		name="description"
		content="Type faf in any project: it writes project.faf from the repo, scores it, and asks if you'd like to take it to 100%."
	/>
	<meta property="og:title" content="The One Word Edition - faf-cli v8.19.0" />
	<meta
		property="og:description"
		content="Type faf in any project: it writes project.faf from the repo, scores it, and asks if you'd like to take it to 100%."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/one-word-edition" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/one-word-edition-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/one-word-edition-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="faf-cli v8.19.0, The One Word Edition: type faf, get project.faf and the way to 100%."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@wolfe_jam" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="The One Word Edition - faf-cli v8.19.0" />
	<meta
		name="twitter:description"
		content="Type faf in any project: it writes project.faf from the repo, scores it, and asks if you'd like to take it to 100%."
	/>
	<meta name="twitter:image" content="https://faf.one/blog/one-word-edition-hero.png" />
	<meta
		name="twitter:image:alt"
		content="faf-cli v8.19.0, The One Word Edition: type faf, get project.faf and the way to 100%."
	/>
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / The One Word Edition
		</div>
		<h1>The One Word Edition</h1>
		<p class="version-tag">faf-cli v8.19.0</p>
		<p class="subtitle">
			One word does the whole first run: <code>faf</code> reads the repo, writes project.faf, scores it,
			and offers to ask you the rest.
		</p>
		<div class="meta">
			<time datetime="2026-12-29">December 29, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/one-word-edition-hero.png"
			alt="faf-cli v8.19.0, The One Word Edition: type faf, get project.faf and the way to 100%."
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> Type <code>faf</code> in any project: it writes project.faf from the
				repo, scores it, and asks if you'd like to take it to 100%.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> <code>faf</code> on its own only showed a score. In a new project
					that meant "project.faf not found", and the parts only you know (the goal, who it's for,
					why it exists) waited for you to find <code>faf go</code>.
				</p>
				<p>
					<strong>Fix.</strong> <code>faf</code> is now <code>faf auto</code>. When the score is under
					100%, it asks once whether you'd like to finish, and saves each answer as you give it.
				</p>
				<p>
					<strong>New state.</strong> One word from a new repo to a scored project.faf, with the way to
					100% offered at the end. Scripts, CI and AI agents are never asked.
				</p>
			</div>
			<p>A new project, <code>faf</code> at a terminal (8.19.0):</p>
			<div class="terminal-block">
				<code>{`$ faf`}</code>
				<code>{`created /tmp/acme-orders/project.faf`}</code>
				<code>{`○ RED 24% 4/17 slots`}</code>
				<code>{`  13 slots from Trophy: project.goal, human_context.who, human_context.what, +10 more`}</code>
				<code>{``}</code>
				<code>{`  faf read your code. Now the part only you know.`}</code>
				<code>{``}</code>
				<code>{`  Would you like to take this project's context score to 100%? [Y/n]`}</code>
			</div>
		</section>

		<section>
			<h2>The interview, offered</h2>
			<ul>
				<li>
					<strong>Enter starts it</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/363" target="_blank" rel="noopener">#363</a>):
					the goal and the six W's first, each with a suggestion from the repo in gray, then the stack
					slots. The score shows after each answer, and your answers are read back at the end.
				</li>
				<li>
					<strong>Nothing is lost.</strong> Each answer is written to project.faf as you give it. Quit, or
					close the terminal, and the next <code>faf go</code> asks only the slots still empty.
				</li>
				<li>
					<strong>Asked once, and a no is taken.</strong> No offer at 100%, none when 100% is out of
					reach, and never in a pipe, CI or an AI agent.
				</li>
				<li>
					<strong><code>faf</code> is <code>faf auto</code></strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/360" target="_blank" rel="noopener">#360</a>).
					A script that only wants the score runs <code>faf score</code>, which writes nothing.
				</li>
			</ul>
		</section>

		<section>
			<h2>When two values tie, you choose</h2>
			<p>
				A repo with both <code>fly.toml</code> and <code>docker-compose.yml</code> has two answers for
				hosting. faf writes the more likely one and keeps the other on that line
				(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/367" target="_blank" rel="noopener">#367</a>):
			</p>
			<div class="terminal-block">
				<code>{`hosting: Fly.io # picked by faf; also found: Docker Compose (faf go asks)`}</code>
			</div>
			<p>
				<code>faf go</code> asks which one, once, even at 100%. Enter keeps the pick; either way the note
				goes. A deploy config is picked over Compose, and two languages with the same number of files
				are flagged the same way.
			</p>
		</section>

		<section>
			<h2>Facts need proof</h2>
			<ul>
				<li>
					<strong>No stack fact from a file name alone</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/366" target="_blank" rel="noopener">#366</a>).
					<code>.nvmrc</code>, <code>app.json</code>, <code>app.yaml</code>, <code>values.yaml</code>,
					<code>template.yaml</code>, <code>playbook.yml</code> and <code>manage.py</code> count only when
					their content, or the file beside them, proves it. A Rails app with an <code>.nvmrc</code> is
					not Node.js; Heroku's <code>app.json</code> is not React Native; a Flask <code>manage.py</code>
					is not Django. The result no longer depends on the order files are listed in.
				</li>
				<li>
					<strong>Commands under <code>instant_context</code></strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/365" target="_blank" rel="noopener">#365</a>)
					now reach AGENTS.md and GEMINI.md.
				</li>
				<li>
					<strong>More stacks, read right:</strong> Clojure
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/353" target="_blank" rel="noopener">#353</a>);
					a Go, Ruby, JVM, .NET, Rust, Clojure or Python server with a JS frontend reads in its own
					language, and as <code>fullstack</code> when the frontend is real
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/356" target="_blank" rel="noopener">#356</a>);
					workspace members and MCP servers with a database
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/358" target="_blank" rel="noopener">#358</a>,
					<a href="https://github.com/Wolfe-Jam/faf-cli/pull/359" target="_blank" rel="noopener">#359</a>).
				</li>
			</ul>
		</section>

		<section>
			<h2>Try it</h2>
			<div class="terminal-block">
				<code>cd your-project   # the repo's root folder</code>
				<code>bunx <NpmPkg name="faf" version="8.19.0" /></code>
				<code>npx --yes <NpmPkg name="faf" version="8.19.0" />   # with Node</code>
			</div>
			<p class="muted-note">
				A red or yellow score on a new repo is normal: the goal and six W's are yours, and
				<code>faf</code> offers to ask you for them. Read <code># found:</code> in
				<code>project.faf</code> to see why each fact was set. Or install it:
				<code>npm i -g <NpmPkg name="faf" version="8.19.0" /></code>, then <code>faf</code>. Homebrew has
				8.19.0 too.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li><strong>Version:</strong> 8.19.0 (December 29, 2026)</li>
				<li>
					<strong>Packages:</strong> <code>faf-cli</code> and <code>faf</code> on npm (same build, with
					provenance) · Homebrew
				</li>
				<li><strong>Tests:</strong> 3,702 passing; Windows nightly green on Node 22 and 24</li>
				<li>
					<strong>Docs:</strong>
					<a href="https://docs.faf.one/getting-started" target="_blank" rel="noopener">getting started</a>
					(the offer and the tie note)
				</li>
				<li>
					<strong>Notes:</strong>
					<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.19.0" target="_blank" rel="noopener">v8.19.0</a>
				</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions — guide the next version. Tell us where faf picked the wrong value.</p>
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
			<p>Built with .faf ☑️ One word. Your project, in context. 🏎️</p>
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
