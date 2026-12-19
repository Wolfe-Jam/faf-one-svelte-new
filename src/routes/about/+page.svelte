<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>About FAF — The Context Standard for AI</title>
	<meta name="description" content="FAF is the persistent AI context format. IANA registered. {data.downloadCount} downloads. 6 MCP servers in the official MCP Registry." />
</svelte:head>

<main class="page">

	<section class="hero">
		<h1>About FAF</h1>
		<p class="sub">The Context Standard for AI</p>
	</section>

	<section class="content">
		<h2>What is .faf?</h2>
		<p><code>project.faf</code> is a structured YAML file that lives in your repo. It tells any AI tool what your project is, how it's built, and who it's for. One file, every tool, every session.</p>
		<p>Think of it as <code>package.json</code> for AI context. Your dependencies have a manifest — now your context does too.</p>
	</section>

	<section class="content">
		<h2>Why it exists</h2>
		<p>Every AI session starts from zero. Your AI re-discovers your stack, your goals, your conventions — every time. That's 91% wasted context.</p>
		<p><code>project.faf</code> fixes that. Define once, AI remembers forever. Across sessions, models, tools, teams, and enterprises.</p>
	</section>

	<section class="content">
		<h2>Credentials</h2>
		<ul>
			<li><strong>IANA Registered</strong> — <a href="https://www.iana.org/assignments/media-types/application/vnd.faf+yaml" target="_blank" rel="noopener"><code>application/vnd.faf+yaml</code></a></li>
			<li><strong>Anthropic MCP #2759</strong> — <a href="https://github.com/modelcontextprotocol/servers/pull/2759" target="_blank" rel="noopener">merged into official registry</a></li>
			<li><strong>{data.downloadCount} downloads</strong> — npm, PyPI, crates.io (live count, refreshed daily)</li>
			<li><strong>6 MCP servers</strong> — Claude, Grok, Gemini, IDEs (Cursor, VS Code), Rust and WJTTC testing, all in the official MCP Registry</li>
			<li><strong>A2A Partner</strong> — <a href="https://a2a-protocol.org/latest/partners/" target="_blank" rel="noopener">listed</a> on the A2A protocol's partners page</li>
			<li><strong>IETF standardization</strong> — in progress</li>
			<li><strong>Zenodo/CERN</strong> — <a href="https://zenodo.org/records/18251362" target="_blank" rel="noopener">academic publication</a></li>
			<li><strong>Awesome Claude Code</strong> — <a href="https://github.com/hesreallyhim/awesome-claude-code" target="_blank" rel="noopener">listed</a> (60K GitHub stars)</li>
			<li><strong>awesome-ai-devtools</strong> — <a href="https://github.com/jamesmurdza/awesome-ai-devtools" target="_blank" rel="noopener">listed</a></li>
			<li><strong>GitHub MCP Registry</strong> — <a href="https://github.com/mcp/one.faf/claude-faf-mcp" target="_blank" rel="noopener">Claude FAF</a> and <a href="https://github.com/mcp/one.faf/faf-mcp" target="_blank" rel="noopener">.FAF Context</a> listed; the <a href="https://github.com/github/github-mcp-server/discussions/1257" target="_blank" rel="noopener">discussion</a> opened to get Claude FAF listed became where developers ask for a listing (1,200+ comments)</li>
		</ul>
	</section>

	<section class="content">
		<h2>The ecosystem</h2>
		<div class="ecosystem-grid">
			<div class="eco-item">
				<strong>faf-cli</strong>
				<span>Terminal — npm</span>
			</div>
			<div class="eco-item">
				<strong>claude-faf-mcp</strong>
				<span>Anthropic — npm</span>
			</div>
			<div class="eco-item">
				<strong>grok-faf-mcp</strong>
				<span>xAI — npm</span>
			</div>
			<div class="eco-item">
				<strong>gemini-faf-mcp</strong>
				<span>Google — PyPI</span>
			</div>
			<div class="eco-item">
				<strong>faf-mcp</strong>
				<span>IDEs — npm</span>
			</div>
			<div class="eco-item">
				<strong>faf-rust-sdk</strong>
				<span>Rust — crates.io</span>
			</div>
		</div>
	</section>

	<section class="content">
		<h2>The three layers</h2>
		<p><code>.faf</code> defines. <code>.md</code> instructs. AI consumes.</p>
		<p>The foundation layer (<code>project.faf</code>) holds structured facts. The instruction layer (<code>CLAUDE.md</code>, <code>AGENTS.md</code>, <code>.cursorrules</code>) holds prose guidance — authored from <code>.faf</code>. The AI reads both.</p>
	</section>

	<section class="content">
		<h2>Origin</h2>
		<p>Created by <a href="https://wolfejam.dev" target="_blank" rel="noopener">James Wolfe</a>. AI context R&D since 2024. FAF launched August 2025 — now IANA-registered and shipping across 3 registries.</p>
		<p>Contact: <a href="mailto:team@faf.one">team@faf.one</a></p>
	</section>

	<section class="content">
		<h2>Founder</h2>
		<p><strong>James Wolfe</strong>, Founder. Creator of the <code>.faf</code> format (IANA-registered) and faf-cli. AAIF Ambassador, <a href="https://www.credly.com/badges/703c3143-f11b-46fc-a1d3-c27771f0aca2" target="_blank" rel="noopener">level 7</a> (the highest).</p>
		<p>Contributor across the MCP ecosystem: claude-faf-mcp, merged by Anthropic into its curated MCP servers list (<a href="https://github.com/modelcontextprotocol/servers/pull/2759" target="_blank" rel="noopener">#2759</a>, October 2025); a question to GitHub on getting MCP servers listed on github.com/mcp, which drew <a href="https://github.com/github/github-mcp-server/discussions/1257#discussioncomment-16977009" target="_blank" rel="noopener">GitHub's accepted answer</a> and became where developers ask for a listing (<a href="https://github.com/github/github-mcp-server/discussions/1257" target="_blank" rel="noopener">1,200+ comments</a>); Cargo (crates.io) support in the official MCP Registry (<a href="https://github.com/modelcontextprotocol/registry/pull/1207" target="_blank" rel="noopener">#1207</a>, <a href="https://github.com/modelcontextprotocol/registry/pull/1511" target="_blank" rel="noopener">#1511</a>); and <a href="https://github.com/aaif-goose/goose/pulls?q=is%3Apr+author%3AWolfe-Jam+is%3Amerged" target="_blank" rel="noopener">goose</a>.</p>
		<p>Also builds open tools for the wider agent ecosystem: <a href="https://chromewebstore.google.com/detail/lnecebepmpjpilldfmndnaofbfjkjlkm" target="_blank" rel="noopener">Agent Discovery Check</a>, a Chrome extension that checks whether a site or repo is ready for AI agents (its Chrome Web Store listing was first approved in September 2025), and the <a href="https://github.com/Wolfe-Jam/rust-mcp-census" target="_blank" rel="noopener">Rust MCP Census</a>, which counts every Rust MCP server in the registry each week.</p>
		<p><a href="https://wolfejam.dev" target="_blank" rel="noopener">wolfejam.dev</a> · <a href="https://x.com/wolfe_jam" target="_blank" rel="noopener">X</a></p>
	</section>

	<section class="content">
		<h2>Company</h2>
		<p>FAF is built by Faf One, Inc., a Delaware corporation.</p>
		<p>Stage: early stage, pre-seed. FAF launched August 2025.</p>
		<p><a href="https://www.linkedin.com/company/faf-one-inc" target="_blank" rel="noopener">Faf One, Inc. on LinkedIn</a></p>
	</section>

	<section class="content footer-section">
		<p class="footer-tagline">The Context Standard for AI</p>
		<p class="footer-iana">IANA Registered · application/vnd.faf+yaml</p>
	</section>

</main>

<style>
	.page {
		max-width: 700px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	.hero {
		text-align: center;
		padding: 4rem 0 2rem;
		border-bottom: 1px solid var(--faf-light-gray);
		margin-bottom: 2rem;
	}

	.hero h1 {
		font-size: 2.2rem;
		font-weight: 800;
		color: var(--faf-black);
		margin-bottom: 0.5rem;
	}

	.sub {
		font-size: 1.1rem;
		color: var(--faf-gray);
	}

	.content {
		padding: 1.5rem 0;
	}

	.content h2 {
		font-size: 1.3rem;
		font-weight: 700;
		color: var(--faf-black);
		margin-bottom: 1rem;
	}

	.content p {
		color: var(--faf-dark);
		line-height: 1.7;
		margin-bottom: 1rem;
	}

	.content ul {
		list-style: none;
		padding: 0;
	}

	.content li {
		padding: 0.5rem 0;
		color: var(--faf-dark);
		border-bottom: 1px solid var(--faf-light-gray);
	}

	.content li:last-child {
		border-bottom: none;
	}

	.content a {
		color: var(--faf-orange);
		text-decoration: none;
	}

	.content a:hover {
		text-decoration: underline;
	}

	code {
		font-family: var(--font-mono);
		background: var(--faf-gray-light);
		padding: 0.15rem 0.4rem;
		border-radius: 4px;
		font-size: 0.9em;
		color: var(--faf-cyan-text);
	}

	.ecosystem-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.75rem;
		margin-top: 1rem;
	}

	.eco-item {
		padding: 1rem;
		background: var(--faf-gray-light);
		border: 1px solid var(--faf-light-gray);
		border-radius: 8px;
	}

	.eco-item strong {
		display: block;
		color: var(--faf-black);
		font-family: var(--font-mono);
		font-size: 0.9rem;
		margin-bottom: 0.25rem;
	}

	.eco-item span {
		color: var(--faf-gray);
		font-size: 0.85rem;
	}

	.footer-section {
		text-align: center;
		padding: 3rem 0;
		border-top: 1px solid var(--faf-light-gray);
		margin-top: 2rem;
	}

	.footer-tagline {
		font-weight: 600;
		color: var(--faf-black);
	}

	.footer-iana {
		font-size: 0.8rem;
		color: var(--faf-gray);
		margin-top: 0.5rem;
	}

	@media (max-width: 768px) {
		.ecosystem-grid {
			grid-template-columns: 1fr;
		}

		.hero h1 {
			font-size: 1.8rem;
		}
	}
</style>
