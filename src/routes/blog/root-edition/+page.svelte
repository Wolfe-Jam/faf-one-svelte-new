<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: faf-cli v8.16.0 — The Root Edition

project.faf is created only in the repo's root folder, and its language and type come from the code itself.

faf init in src/ or ~/Projects refuses, and names the root.
faf git <url> prints another repo's context; it never writes it as yours.

3,352 tests · npm + Homebrew

npx faf-cli@8.16.0 auto

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/root-edition';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>The Root Edition - faf-cli v8.16.0 | FAF</title>
	<meta
		name="description"
		content="project.faf is created only in the repo's root folder, and its language and type come from the code itself."
	/>
	<meta property="og:title" content="The Root Edition - faf-cli v8.16.0" />
	<meta
		property="og:description"
		content="project.faf is created only in the repo's root folder, and its language and type come from the code itself."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/root-edition" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/root-edition-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/root-edition-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="faf-cli v8.16.0, The Root Edition: project.faf lives in the repo's root folder."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="The Root Edition - faf-cli v8.16.0" />
	<meta
		name="twitter:description"
		content="project.faf is created only in the repo's root folder, and its language and type come from the code itself."
	/>
	<meta name="twitter:image" content="https://faf.one/blog/root-edition-hero.png" />
	<meta
		name="twitter:image:alt"
		content="faf-cli v8.16.0, The Root Edition: project.faf lives in the repo's root folder."
	/>
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / The Root Edition
		</div>
		<h1>The Root Edition</h1>
		<p class="version-tag">faf-cli v8.16.0</p>
		<p class="subtitle">
			project.faf lives in one place: your repo's root folder, beside README.md and package.json.
			faf now creates it there and nowhere else, and reads what the project is from its code.
		</p>
		<div class="meta">
			<time datetime="2026-12-11">December 11, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/root-edition-hero.png"
			alt="faf-cli v8.16.0, The Root Edition: project.faf lives in the repo's root folder."
			width="1200"
			height="630"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> project.faf is created only in the repo's root folder, and its
				language and type come from the code itself.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> faf refused only your home folder and <code>/</code>. Run
					<code>faf init</code> in a repo's <code>src/</code> or in <code>~/Projects</code> and it wrote a
					project.faf there, where no agent looks for it. <code>faf git &lt;url&gt;</code> wrote another
					repo's context to <code>./project.faf</code>, wherever you ran it.
				</p>
				<p>
					<strong>Fix.</strong> faf knows where the root is without asking: in a git repo, its top-level
					folder (or a package inside it with its own manifest); otherwise the folder you're in, unless it
					is home, <code>/</code> or a folder of projects.
				</p>
				<p>
					<strong>New state.</strong> Anywhere else, faf says where the root is and writes nothing.
					<code>faf git</code> prints. And the language and type come from the repo's bytes of code, not
					from a stray file.
				</p>
			</div>
			<p>A made-up repo on the published 8.16.0 (folder paths shortened):</p>
			<div class="terminal-block">
				<code>{`$ cd acme-web/src && npx faf-cli init`}</code>
				<code>{`faf: …/acme-web/src is inside the git repo …/acme-web and is not a package`}</code>
				<code>{`with its own manifest, so faf did not create project.faf there.`}</code>
				<code>{`project.faf goes in the repo's root folder: …/acme-web`}</code>
			</div>
		</section>

		<section>
			<h2>Where project.faf goes</h2>
			<ul>
				<li>
					<strong>In a git repo:</strong> its top-level folder, or a package inside it with its own
					manifest (<code>packages/acme-api/package.json</code>, a crate published on its own).
				</li>
				<li>
					<strong>Not a git repo yet:</strong> the folder you're in, unless it is your home folder,
					<code>/</code>, or a folder of projects like <code>~/Projects</code>. A folder of projects with
					its own README or manifest counts as a project.
				</li>
				<li>
					<strong>Refused, with the reason:</strong> <code>faf init</code>, <code>faf auto</code> and
					<code>faf conductor import</code>, including a <code>--output</code> pointing elsewhere.
				</li>
				<li>
					<strong>Yours stays yours:</strong> a project.faf you placed somewhere else is still read and
					edited. A <code>.faf</code> with its own name (<code>--output sub/acme.faf</code>) and a
					<code>soul.fafm</code> are written where you say.
				</li>
				<li>
					<strong><code>faf git &lt;url&gt;</code> prints</strong> the <code>.faf</code> and its score;
					<code>--output</code> saves it. Another repo's context is never written as yours.
				</li>
				<li>
					<strong>For library users:</strong> <code>safeWriteFile</code> and <code>writeFaf</code> refuse
					to create those files outside a root (<code>SafePathError</code> <code>not-project-root</code>),
					and <code>isProjectRoot</code> / <code>projectRootProblem</code> let you ask first.
				</li>
			</ul>
		</section>

		<section>
			<h2>Read from the code</h2>
			<ul>
				<li>
					<strong>Language from the bytes of code</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/326" target="_blank" rel="noopener">#326</a>).
					The manifest's language stands when its family has at least 20% of the code; otherwise the
					language with the most code wins, and <code># found:</code> says why
					(<code>C has the most code (98%)</code>).
				</li>
				<li>
					<strong>A stray file is a hint, not the type</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/327" target="_blank" rel="noopener">#327</a>,
					<a href="https://github.com/Wolfe-Jam/faf-cli/pull/328" target="_blank" rel="noopener">#328</a>).
					A manifest sets the type only when the code backs it. A Rust crate with a binary is
					<code>cli</code>; a README of links with no code is <code>documentation</code>.
				</li>
				<li>
					<strong>The build tool the build script runs</strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/330" target="_blank" rel="noopener">#330</a>).
					<code>tsc -b &amp;&amp; vite build</code> is Vite; a framework beats an orchestrator, which beats
					a type-check. <code>package.json</code> fills <code>test</code> and <code>lint</code> only in a
					JavaScript project, so a Django repo no longer gets <code>npm run test</code>.
				</li>
				<li>
					<strong><code>faf hash</code></strong>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/325" target="_blank" rel="noopener">#325</a>):
					the facts hash as open code, <code>v1:&lt;sha256&gt;</code>, the value fafHub keeps for each
					version. Same facts, same hash. And <code>fetchRepoArchive</code>
					(<a href="https://github.com/Wolfe-Jam/faf-cli/pull/324" target="_blank" rel="noopener">#324</a>):
					<code>faf git</code>'s fetch with no git, for a Worker.
				</li>
			</ul>
		</section>

		<section>
			<h2>Try it</h2>
			<div class="terminal-block">
				<code>npx --yes <NpmPkg name="faf-cli" version="8.16.0" /> --version</code>
				<code>cd your-project   # the repo's root folder</code>
				<code>npx --yes <NpmPkg name="faf-cli" version="8.16.0" /> auto</code>
				<code>npx --yes <NpmPkg name="faf-cli" version="8.16.0" /> git facebook/react   # prints, writes nothing</code>
			</div>
			<p class="muted-note">
				A red or yellow score on a new repo is normal: the goal and six W's are yours to confirm in
				<code>faf go</code>. Read <code># found:</code> in <code>project.faf</code> to see why the
				project got its language and type. Or install it: <code>npm i -g <NpmPkg name="faf" version="8.16.0" /></code>,
				then <code>faf auto</code>. Homebrew has 8.16.0 too.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li><strong>Version:</strong> 8.16.0 (December 11, 2026)</li>
				<li>
					<strong>Packages:</strong> <code>faf-cli</code> and <code>faf</code> on npm (same build) ·
					Homebrew
				</li>
				<li><strong>Tests:</strong> 3,352 passing; Windows nightly green on Node 22 and 24</li>
				<li>
					<strong>Docs:</strong>
					<a href="https://docs.faf.one/getting-started" target="_blank" rel="noopener">getting started</a>
					·
					<a href="https://docs.faf.one/stacks" target="_blank" rel="noopener">stacks</a>
					(language, type and build tool)
				</li>
				<li>
					<strong>Notes:</strong>
					<a href="https://github.com/Wolfe-Jam/faf-cli/releases/tag/v8.16.0" target="_blank" rel="noopener">v8.16.0</a>
				</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions — guide the next version. Tell us where faf found the wrong root.</p>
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
			<p>Built with .faf ☑️ project.faf, beside README.md. 🏎️</p>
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
