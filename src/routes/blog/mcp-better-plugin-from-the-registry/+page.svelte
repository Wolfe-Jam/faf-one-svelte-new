<!-- Release post, copied from the matching-client gold (spine) with every-repo-edition styles (tokens).
     Covers mcp-better v0.6.0 → v0.9.1, the first faf.one write-up since v0.5.0. -->
<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';
	import NpmPkg from '#lib/NpmPkg.svelte';

	const shareText = `🏁 Just shipped: mcp-better v0.9.1 — plugins you can install as-is

A plugin is packaging: one MCP Registry entry in, an Agent Plugins folder out.

--check exits 1 when the registry has moved on.
Credentials are listed by name, never written.

crates.io · npm · MCP Registry

npx -y mcp-better@0.9.1 plugin <registry-name>

Help guide what we build —
Comments · suggestions welcome.`;
	const shareUrl = 'https://faf.one/blog/mcp-better-plugin-from-the-registry';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>A plugin from the registry - mcp-better v0.9.1 | FAF</title>
	<meta
		name="description"
		content="mcp-better v0.9.1: plugins you can install as-is. One MCP Registry entry in, an Agent Plugins folder out, and --check says when the registry has moved on. Plus v0.6.0 to v0.8.0 since the last write-up."
	/>
	<meta property="og:title" content="A plugin from the registry - mcp-better v0.9.1" />
	<meta
		property="og:description"
		content="Plugins you can install as-is. One MCP Registry entry in, an Agent Plugins folder out, and --check says when the registry has moved on."
	/>
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://faf.one/blog/mcp-better-plugin-from-the-registry" />
	<meta property="og:site_name" content=".faf Format Authority" />
	<meta
		property="og:image"
		content="https://faf.one/blog/mcp-better-plugin-from-the-registry-hero.png"
	/>
	<meta
		property="og:image:secure_url"
		content="https://faf.one/blog/mcp-better-plugin-from-the-registry-hero.png"
	/>
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="A plugin from the registry — mcp-better v0.9.1 · plugins you can install as-is"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@fafformat" />
	<meta name="twitter:creator" content="@wolfe_jam" />
	<meta name="twitter:title" content="A plugin from the registry - mcp-better v0.9.1" />
	<meta
		name="twitter:description"
		content="Plugins you can install as-is. One MCP Registry entry in, an Agent Plugins folder out, and --check says when the registry has moved on."
	/>
	<meta
		name="twitter:image"
		content="https://faf.one/blog/mcp-better-plugin-from-the-registry-hero.png"
	/>
	<meta
		name="twitter:image:alt"
		content="A plugin from the registry — mcp-better v0.9.1 · plugins you can install as-is"
	/>
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / A plugin from the registry
		</div>
		<h1>A plugin from the registry</h1>
		<p class="version-tag">mcp-better v0.9.1 · 7/28</p>
		<p class="subtitle">Plugins you can install as-is.</p>
		<div class="meta">
			<time datetime="2026-12-02">December 2, 2026</time>
			<span class="separator">•</span>
			<span class="category release">Release</span>
		</div>
	</header>

	<div class="hero-image">
		<img
			src="/blog/mcp-better-plugin-from-the-registry-hero.png"
			alt="A plugin from the registry — mcp-better v0.9.1 · plugins you can install as-is"
			width="1200"
			height="630"
			loading="eager"
			decoding="async"
		/>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead">
				<strong>TL;DR:</strong> a plugin is packaging: it adds no runtime, the tools are in the
				server it points to. <code>mcp-better plugin</code> turns an MCP Registry entry into an
				Agent Plugins 1.0.0 folder, <code>plugin.json</code> and <code>mcp.json</code>, and
				<code>--check</code> says when the registry has moved on. v0.9.1: plugins you can install
				as-is.
			</p>
			<div class="lead plain-english">
				<p class="plain-label">In Plain English</p>
				<p>
					<strong>Old state.</strong> A plugin for an MCP server is written by hand. Nothing tells
					you when the server's registry entry changes, so the plugin quietly falls behind.
				</p>
				<p>
					<strong>Fix.</strong> One command reads the registry entry and writes the plugin. A second
					command compares that plugin with the registry later, and fails when they no longer match.
				</p>
				<p>
					<strong>New state.</strong> The plugin starts the server the registry lists, at its
					version. Secrets stay out of it. CI can fail on drift.
				</p>
			</div>
			<div class="terminal-block">
				<code>cargo install mcp-better --version 0.9.1 --locked</code>
				<code>npx --yes <NpmPkg name="mcp-better" version="0.9.1" /></code>
			</div>
			<p class="muted-note">
				<strong>We are Cargo.</strong> <code>cargo install</code> is the install: it builds from
				source and needs Rust 1.88 or newer. <code>npx</code> is the try path: it downloads the release
				binary, so no toolchain is needed.
			</p>
		</section>

		<section>
			<h2>What happened since the matching client</h2>
			<p>
				One blog, one arc. The last write-up here was
				<a href="/blog/mcp-better-matching-client">v0.5.0, matching client completes MRTR</a>. Five
				releases since, each with its lesson in the CHANGELOG:
			</p>
			<ul>
				<li>
					<strong>0.6.0</strong>: the official MCP conformance suite in CI. Walked through step by
					step on wolfejam.dev:
					<a
						href="https://wolfejam.dev/blog/mcp-conformance-suite-in-ci"
						target="_blank"
						rel="noopener">Run the official MCP conformance suite against your server, in CI</a
					>.
				</li>
				<li>
					<strong>0.7.0</strong>: tools say what they do. Every tool is annotated read-only, and
					<code>confirm_echo</code> asks only clients that declared elicitation.
				</li>
				<li>
					<strong>0.8.0</strong>: confirmations that hold. The sealed state expires after 5 minutes,
					and a changed message in round 2 is refused. The lesson, with real captures:
					<a
						href="https://wolfejam.dev/blog/stateless-confirmation"
						target="_blank"
						rel="noopener">A confirmation with no session</a
					>.
				</li>
				<li><strong>0.9.0</strong>: a plugin from the registry.</li>
				<li><strong>0.9.1</strong>: plugins you can install as-is. This post.</li>
			</ul>
			<p>
				Still <strong>7/28</strong>. Still identity <code>io.github.Wolfe-Jam/mcp-better</code>.
				Still three tools.
			</p>
		</section>

		<section>
			<h2>What 0.9 is</h2>
			<p>
				<strong>Lesson:</strong> a plugin is only as good as the command it writes: it must start the
				package the registry lists, carry no credential, and hand the user's values to the server.
			</p>
			<p>One registry entry in, an Agent Plugins folder out:</p>
			<div class="terminal-block">
				<code>$ mcp-better plugin io.github.Wolfe-Jam/mcp-better</code>
				<code>wrote mcp-better/plugin.json and mcp.json (mcp-better via npm)</code>
			</div>
			<p>
				The <code>mcp.json</code> it writes starts the server at the registry's version:
				<code>"command": "npx"</code>, <code
					>"args": ["-y", "<NpmPkg name="mcp-better" version="0.9.1" />"]</code
				>. Later, <code>--check</code> compares the folder with the registry:
			</p>
			<div class="terminal-block">
				<code>$ mcp-better plugin io.github.Wolfe-Jam/mcp-better --check ./mcp-better</code>
				<code>no drift: ./mcp-better (server `mcp-better`) starts what the registry lists</code>
				<code> </code>
				<code>$ mcp-better plugin io.github.Wolfe-Jam/mcp-better --check ./stale</code>
				<code>drift in ./stale (server `mcp-better`):</code>
				<code>  - `mcp-better` pins mcp-better 0.8.0, registry now 0.9.1</code>
			</div>
			<p>
				The first exits 0, the second exits 1, so CI can fail on it. Other differences are notes,
				not drift. <code>--check</code> works on hand-written plugins too.
			</p>
			<p>
				What 0.9.1 fixed, after independent reviews of 0.9.0, among them a 46,000-entry registry
				sweep:
			</p>
			<ul>
				<li>
					<strong>Swapped packages are drift.</strong> Anything run before the package the registry
					lists (another package, a second image, <code>--entrypoint sh</code>) exits 1.
				</li>
				<li>
					<strong>Credentials are held back.</strong> What looks like one, by its name or its shape,
					is listed by name and never written. It's a pattern check: keep credentials out of the
					registry entry.
				</li>
				<li>
					<strong>Docker gets the user's values.</strong> Each value the user must set is passed on
					with <code>-e NAME</code>.
				</li>
			</ul>
			<p>
				0.9.0, across the 500 latest registry entries (November 27): 497 plugins written, every file valid
				against the Agent Plugins schemas. The other 3 had nothing to start.
			</p>
		</section>

		<section>
			<h2>Try it</h2>
			<p><strong>Write a plugin</strong> for any server in the MCP Registry:</p>
			<div class="terminal-block">
				<code>npx --yes <NpmPkg name="mcp-better" version="0.9.1" /> plugin io.github.Wolfe-Jam/mcp-better</code>
			</div>
			<p><strong>Check it later</strong> (exit 1 on drift):</p>
			<div class="terminal-block">
				<code
					>npx --yes <NpmPkg name="mcp-better" version="0.9.1" /> plugin io.github.Wolfe-Jam/mcp-better --check ./mcp-better</code
				>
			</div>
			<p class="muted-note">
				More:
				<a
					href="https://github.com/Wolfe-Jam/mcp-better/releases/tag/v0.9.1"
					target="_blank"
					rel="noopener">v0.9.1 release notes</a
				>
				·
				<a
					href="https://github.com/Wolfe-Jam/mcp-better/blob/main/CHANGELOG.md"
					target="_blank"
					rel="noopener">CHANGELOG</a
				>
				·
				<a href="/blog/mcp-better-matching-client">matching client (v0.5.0)</a>
				·
				<a href="https://github.com/Wolfe-Jam/mcp-better" target="_blank" rel="noopener">repo</a>.
			</p>
		</section>

		<section>
			<h2>Technical details</h2>
			<ul>
				<li><strong>Version:</strong> 0.9.1 (December 1, 2026)</li>
				<li><strong>Protocol:</strong> 2026-07-28 (7/28)</li>
				<li><strong>Identity:</strong> <code>io.github.Wolfe-Jam/mcp-better</code></li>
				<li>
					<strong>Packages:</strong> crates.io, npm and the MCP Registry, same version. GitHub
					Releases carries the binaries.
				</li>
				<li>
					<strong>Tools:</strong> <code>health</code> → <code>echo</code> →
					<code>confirm_echo</code>, all three annotated read-only
				</li>
				<li>
					<strong>Plugin output:</strong> Agent Plugins 1.0.0, <code>plugin.json</code> +
					<code>mcp.json</code>
				</li>
				<li><strong>Tests:</strong> the crate's own 84 tests pass from the published package</li>
			</ul>
		</section>

		<section class="feedback-invite">
			<h2>Feedback welcome</h2>
			<p>Questions, nits, suggestions: guide the next version. Tell us what you want to see.</p>
			<div class="feedback-actions">
				<a href={xIntent} target="_blank" rel="noopener" class="feedback-btn">Post on X</a>
				<a
					href="https://github.com/Wolfe-Jam/mcp-better/issues/new"
					target="_blank"
					rel="noopener"
					class="feedback-btn secondary"
				>
					Tell us on GitHub
				</a>
			</div>
		</section>

		<section class="footer-note">
			<p>Built with .faf ☑️ A plugin is packaging. 🏎️</p>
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
