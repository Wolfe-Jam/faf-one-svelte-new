<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: claude-faf-mcp v7.4.0 · faf-mcp v4.4.0 · grok-faf-mcp v2.3.0 — The Project Root Edition

An AI can no longer drop project.faf into a random subfolder of your repo.

Ask for one in docs/: refused, nothing changed.
Ask in the root: written, with suggestions you confirm.

Three MCPs · one rule · on faf-cli

bunx grok-faf-mcp@2.3.0

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/project-root-edition';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
	const DESC =
		'claude-faf-mcp 7.4.0, faf-mcp 4.4.0 and grok-faf-mcp 2.3.0 write a new project.faf only in a project\'s root folder, on faf-cli 8.17.0.';
	const ALT =
		'The Project Root Edition: claude-faf-mcp v7.4.0, faf-mcp v4.4.0 and grok-faf-mcp v2.3.0. project.faf goes in the project root.';
</script>

<svelte:head>
	<title>The Project Root Edition - claude-faf-mcp v7.4.0 · faf-mcp v4.4.0 · grok-faf-mcp v2.3.0 | FAF</title>
	<meta name="description" content={DESC} />
	<meta property="og:title" content="The Project Root Edition - three FAF MCPs" />
	<meta property="og:description" content={DESC} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/project-root-edition" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta property="og:image" content="https://faf.one/blog/project-root-edition-hero.png" />
	<meta property="og:image:secure_url" content="https://faf.one/blog/project-root-edition-hero.png" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={ALT} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="The Project Root Edition - three FAF MCPs" />
	<meta name="twitter:description" content={DESC} />
	<meta name="twitter:image" content="https://faf.one/blog/project-root-edition-hero.png" />
	<meta name="twitter:image:alt" content={ALT} />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / The Project Root Edition
		</div>
		<h1>The Project Root Edition</h1>
		<p class="version-tag">claude-faf-mcp v7.4.0 · faf-mcp v4.4.0 · grok-faf-mcp v2.3.0</p>
		<p class="subtitle">
			claude-faf-mcp, faf-mcp and grok-faf-mcp now follow faf-cli's root rule. Ask any of them for a new project.faf
			and it goes in one place: the project's root folder, beside README.md.
		</p>
		<div class="meta">
			<time datetime="2026-12-16">December 16, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<video
			src="/blog/project-root-edition-hero.mp4"
			poster="/blog/project-root-edition-hero.png"
			autoplay
			loop
			muted
			playsinline
			width="1200"
			height="630"
			aria-label={ALT}
		></video>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> claude-faf-mcp, faf-mcp and grok-faf-mcp write a new project.faf only
				in a project's root folder, as <code>faf init</code> does. Suggestions for the goal and six W's
				are offered for you to confirm, never written for you.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> faf-cli 8.16.0 (<a href="/blog/root-edition">The Root Edition</a>)
					made <code>faf init</code> refuse a subfolder of a repo. The MCP servers didn't all follow it
					yet: an AI using them could still put a project.faf in <code>docs/</code> or <code>src/</code>,
					where no agent looks for it.
				</p>
				<p>
					<strong>Fix.</strong> Every MCP tool that creates a project.faf now asks faf-cli first.
					faf-cli knows where a project's root is: the top of a git repo, or a package inside it with
					its own manifest.
				</p>
				<p>
					<strong>New state.</strong> In a subfolder, the tool names the root and changes nothing. In
					the root, it writes project.faf. Suggestions for the goal and six W's are offered for you to
					confirm; grok-faf-mcp's reply now lists each one with its source.
				</p>
			</div>
			<p>
				A made-up repo, <code>shop-api</code>. The refusal is the same on the published faf-mcp 4.4.0
				and grok-faf-mcp 2.3.0; the root write below is grok-faf-mcp's (folder paths shortened):
			</p>
			<div class="terminal-block">
				<code>{`faf_init  shop-api/docs`}</code>
				<code>{`❌ …/shop-api/docs is inside the git repo …/shop-api and is not a package`}</code>
				<code>{`with its own manifest, so faf did not create project.faf there.`}</code>
				<code>{`project.faf goes in the repo's root folder: …/shop-api Nothing was changed.`}</code>
				<code>{` `}</code>
				<code>{`faf_init  shop-api`}</code>
				<code>{`✅ Created project.faf in …/shop-api (type: backend)`}</code>
				<code>{`Score: 24% (always-33)`}</code>
				<code>{`💡 faf_score shows every slot; fill the empty ones to reach ✪ 100%.`}</code>
				<code>{`1 suggestion for the goal and the six W's (README.md):`}</code>
				<code>{`  • project.goal: "Order API for a made-up shop." (from README.md § first paragraph)`}</code>
				<code>{`Not written: ask the user to confirm each one.`}</code>
			</div>
		</section>

		<section>
			<h2>claude-faf-mcp v7.4.0</h2>
			<p class="oneliner">
				<strong>faf_init writes a new project.faf only in a project's root folder, faf_git joins the
				Core, and faf-cli 8.17.0 reads every stack from its own manifest.</strong>
			</p>
			<ul>
				<li>
					<strong><code>faf_init</code> follows <code>faf init</code>'s folder rule</strong>
					(<a href="https://github.com/Wolfe-Jam/claude-faf-mcp/issues/199" target="_blank" rel="noopener">#199</a>),
					and <code>faf_auto</code>, <code>faf_quick</code> and <code>faf_git</code> with a path follow it
					too.
				</li>
				<li>
					<strong><code>faf_git</code> is in the Core:</strong> authoring a project.faf from a repo URL
					is listed by default, not only with <code>FAF_TOOLS=all</code>.
				</li>
				<li>
					<strong>faf-cli 8.17.0 inside:</strong> the project's name comes from its own manifest on every
					stack, and its build, test and lint commands from what the repo declares.
				</li>
			</ul>
		</section>

		<section>
			<h2>faf-mcp v4.4.0</h2>
			<p class="oneliner">
				<strong>faf_init writes project.faf in the current folder or a project's root folder, as faf
				init does; faf_claude writes Copilot's instructions; faf-cli 8.17.0 inside.</strong>
			</p>
			<ul>
				<li>
					<strong>Every writer of a new project.faf follows the root rule:</strong>
					<code>faf_init</code>
					(<a href="https://github.com/Wolfe-Jam/faf-mcp/issues/137" target="_blank" rel="noopener">#137</a>),
					and <code>faf_auto</code>, <code>faf_quick</code>, <code>faf_git</code> with a path and
					<code>faf_write</code>
					(<a href="https://github.com/Wolfe-Jam/faf-mcp/pull/140" target="_blank" rel="noopener">#140</a>).
				</li>
				<li>
					<strong><code>faf_init</code> with no path writes in the current folder</strong>, as its
					description says. It used to write to <code>~/Projects/unnamed-project</code> and move the
					session there.
				</li>
				<li>
					<strong>GitHub Copilot's instructions:</strong> <code>faf_claude {'{ copilot: true }'}</code>
					writes <code>.github/copilot-instructions.md</code>, as <code>faf export --copilot</code> does.
				</li>
			</ul>
		</section>

		<section>
			<h2>grok-faf-mcp v2.3.0</h2>
			<p class="oneliner">
				<strong>faf_init writes a new project.faf only in a project's root folder and offers faf-cli's
				suggestions for you to confirm; faf-cli 8.17.0 inside.</strong>
			</p>
			<ul>
				<li>
					<strong><code>faf_init</code> follows <code>faf init</code>'s folder rules</strong>
					(<a href="https://github.com/Wolfe-Jam/grok-faf-mcp/issues/201" target="_blank" rel="noopener">#201</a>),
					and <code>faf_write</code> follows the same rule. Thanks to Tongzhao Liu, whose report surfaced
					this.
				</li>
				<li>
					<strong>Suggestions you confirm</strong>
					(<a href="https://github.com/Wolfe-Jam/grok-faf-mcp/issues/190" target="_blank" rel="noopener">#190</a>):
					after writing project.faf, the reply lists each suggestion for the goal and six W's with its
					source. None is written.
				</li>
				<li>
					<strong>Published from GitHub Actions</strong> with npm Trusted Publishing, with a provenance
					statement.
				</li>
			</ul>
		</section>

		<section>
			<h2>Try it</h2>
			<div class="terminal-block">
				<code>claude mcp add claude-faf-mcp -- bunx <NpmPkg name="claude-faf-mcp" version="7.4.0" /></code>
				<code>claude mcp add faf-mcp -- bunx <NpmPkg name="faf-mcp" version="4.4.0" /></code>
				<code>claude mcp add grok-faf-mcp -- bunx <NpmPkg name="grok-faf-mcp" version="2.3.0" /></code>
			</div>
			<p class="muted-note">
				No Bun? Use <code>npx --yes</code> in place of <code>bunx</code>. Each is a stdio MCP server: run
				on its own in a terminal, it waits for a client. A red or yellow score on a new repo is normal:
				the goal and six W's are yours to confirm. All three are on npm, the MCP Registry and Homebrew.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li>
					<strong>Versions:</strong> claude-faf-mcp 7.4.0 and faf-mcp 4.4.0 (December 15) ·
					grok-faf-mcp 2.3.0 (December 16)
				</li>
				<li>
					<strong>Engine:</strong> faf-cli 8.17.0 inside; the root rule
					(<code>projectRootProblem</code>) since 8.16.0
				</li>
				<li>
					<strong>Notes:</strong>
					<a href="https://github.com/Wolfe-Jam/claude-faf-mcp/releases/tag/v7.4.0" target="_blank" rel="noopener">claude-faf-mcp v7.4.0</a>
					·
					<a href="https://github.com/Wolfe-Jam/faf-mcp/releases/tag/v4.4.0" target="_blank" rel="noopener">faf-mcp v4.4.0</a>
					·
					<a href="https://github.com/Wolfe-Jam/grok-faf-mcp/releases/tag/v2.3.0" target="_blank" rel="noopener">grok-faf-mcp v2.3.0</a>
				</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions — guide the next version. Tell us where a tool found the wrong root.</p>
			<div class="feedback-actions">
				<a href={xIntent} target="_blank" rel="noopener" class="feedback-btn">Post on X</a>
				<a
					href="https://github.com/Wolfe-Jam/faf-mcp/issues/new"
					target="_blank"
					rel="noopener"
					class="feedback-btn secondary"
				>
					Tell us on GitHub
				</a>
			</div>
		</section>

		<section class="footer-note">
			<p>Built with .faf ☑️ One project.faf, in the project root. 🏎️</p>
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

	/* The site-wide section rule adds 96px top and bottom; posts need none. */
	.post-content section {
		padding: 0;
		margin-bottom: 2.5rem;
	}

	.oneliner {
		margin: 0 0 1rem;
		line-height: 1.6;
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
