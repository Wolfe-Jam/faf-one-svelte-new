<script>
	function downloadAsset(filename) {
		// In production, these would link to actual assets
		alert(`Press kit asset "${filename}" will be available soon!`);
	}
</script>

<svelte:head>
	<title>Press Kit - .faf Format</title>
	<meta name="description" content=".faf press kit - logos, brand assets, and information for media">
</svelte:head>

<div class="press-hero">
	<div class="container">
		<h1>📣 Press Kit</h1>
		<p class="subtitle">Press kit — logos, facts, and links for media</p>
		<div class="press-release-link">
			<a href="/press-release" class="btn-press-release">Latest press release →</a>
			<a href="/68-minutes" class="btn-press-release secondary">68 Minutes story →</a>
			<a href="/blog" class="btn-press-release secondary">Blog →</a>
		</div>
	</div>
</div>

<section class="press-intro">
	<div class="container">
		<div class="intro-box">
			<h2>About .faf</h2>
			<p class="lead">
				.faf (Foundational AI-context Format) — structured project context AIs and tools can read.
			</p>
			<p>
				IANA-registered media type. Open-source CLI and MCP servers. One file, versioned with the repo.
			</p>
		</div>
	</div>
</section>

<section class="press-facts">
	<div class="container">
		<h2>Key Facts</h2>
		<div class="facts-grid">
			<div class="fact-card">
				<h3>Launched</h3>
				<p>August 2025</p>
			</div>
			<div class="fact-card">
				<h3>Company</h3>
				<p>Faf One, Inc. (Delaware)</p>
			</div>
			<div class="fact-card">
				<h3>Founder</h3>
				<p>James Wolfe</p>
			</div>
			<div class="fact-card">
				<h3>Stage</h3>
				<p>Early stage · pre-seed</p>
			</div>
			<div class="fact-card">
				<h3>Location</h3>
				<p>Atlanta, GA</p>
			</div>
			<div class="fact-card">
				<h3>Format</h3>
				<p>application/vnd.faf+yaml</p>
			</div>
			<div class="fact-card">
				<h3>Registry</h3>
				<p>Anthropic MCP #2759</p>
			</div>
			<div class="fact-card">
				<h3>License</h3>
				<p>MIT (tools listed on site)</p>
			</div>
			<div class="fact-card">
				<h3>Install</h3>
				<p>npm · brew · crates · PyPI</p>
			</div>
			<div class="fact-card fact-card-wide">
				<h3>Listed in</h3>
				<p>GitHub MCP Registry · Awesome Claude Code (60K GitHub stars) · awesome-ai-devtools</p>
			</div>
		</div>
	</div>
</section>

<section class="press-achievements">
	<div class="container">
		<h2>Evolution & Achievements</h2>
		<div class="achievements-list">
			<div class="achievement">
				<div class="achievement-icon">☑️</div>
				<div class="achievement-content">
					<h3>.faf Format Created</h3>
					<p>Foundational AI-context Format - YAML and 🍜 noodles for AI</p>
				</div>
			</div>
			
			<div class="achievement">
				<div class="achievement-icon">☑️</div>
				<div class="achievement-content">
					<h3>CLI + scoring engines</h3>
					<p>faf-cli and WASM scoring kernel — open source, registry-published</p>
				</div>
			</div>
			
			<div class="achievement">
				<div class="achievement-icon">☑️</div>
				<div class="achievement-content">
					<h3>fafdev.tools</h3>
					<p>Browser-side authoring tools for .faf</p>
				</div>
			</div>
			
			<div class="achievement">
				<div class="achievement-icon">☑️</div>
				<div class="achievement-content">
					<h3>MCP servers</h3>
					<p>Claude, Grok, Gemini, faf-mcp for IDEs — Anthropic registry #2759</p>
				</div>
			</div>
			
			<div class="achievement">
				<div class="achievement-icon">☑️</div>
				<div class="achievement-content">
					<h3>CLI install</h3>
					<p><code>npm i -g faf-cli</code> · brew · crates · PyPI family</p>
				</div>
			</div>
			
			<div class="achievement">
				<div class="achievement-icon">☑️</div>
				<div class="achievement-content">
					<h3>Chrome Extension</h3>
					<p>Chrome Web Store — extract context from pages into .faf</p>
				</div>
			</div>
			
			<div class="achievement">
				<div class="achievement-icon">🏁</div>
				<div class="achievement-content">
					<h3>WJTTC</h3>
					<p>MCP testing certification — open suite + GitHub Action</p>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="press-quotes">
	<div class="container">
		<h2>Quotes</h2>
		<div class="quotes-grid">
			<div class="quote-card">
				<h3>The Format</h3>
				<blockquote>
					"package.json wasn't built for this, .faf was"
				</blockquote>
				<cite>— .faf Inventor</cite>
			</div>

			<div class="quote-card">
				<h3>The Difference</h3>
				<blockquote>
					"package.json gives me a list of dependencies, .faf shows me how to use them"
				</blockquote>
				<cite>— Claude Code (Anthropic)</cite>
			</div>

			<div class="quote-card">
				<h3>The Evolution</h3>
				<blockquote>
					"README for the AI era"
				</blockquote>
				<cite>— Google Gemini CLI</cite>
			</div>
		</div>
	</div>
</section>

<section class="press-assets">
	<div class="container">
		<h2>Brand Assets</h2>
		<div class="assets-grid">
			<div class="asset-card">
				<div class="asset-preview logo-preview">.faf</div>
				<h3>Logo Pack</h3>
				<p>SVG, PNG in various sizes</p>
				<button onclick={() => downloadAsset('logo-pack.zip')} class="btn-download">
					Download →
				</button>
			</div>
			
			<div class="asset-card">
				<div class="asset-preview color-preview">
					<div class="color-swatch orange"></div>
					<div class="color-swatch black"></div>
					<div class="color-swatch white"></div>
				</div>
				<h3>Brand Colors</h3>
				<p>Official color palette</p>
				<button onclick={() => downloadAsset('colors.zip')} class="btn-download">
					Download →
				</button>
			</div>
			
			<div class="asset-card">
				<div class="asset-preview screenshot-preview">UI</div>
				<h3>Screenshots</h3>
				<p>Product screenshots</p>
				<button onclick={() => downloadAsset('screenshots.zip')} class="btn-download">
					Download →
				</button>
			</div>
			
			<div class="asset-card">
				<div class="asset-preview doc-preview">📄</div>
				<h3>Press Release</h3>
				<p>Latest announcement</p>
				<button onclick={() => downloadAsset('press-release.pdf')} class="btn-download">
					Download →
				</button>
			</div>
		</div>
	</div>
</section>

<section class="press-timeline">
	<div class="container">
		<h2>Company Timeline</h2>
		<div class="timeline-container">
			<div class="timeline-entry">
				<div class="timeline-date">2024</div>
				<div class="timeline-event">
					<h4>AI context research</h4>
					<p>Research into persistent AI context begins: every AI session starts from zero.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Aug 2025</div>
				<div class="timeline-event">
					<h4>FAF launches</h4>
					<p>The <code>.faf</code> format and faf-cli go public on GitHub.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Sep 2025</div>
				<div class="timeline-event">
					<h4>First releases</h4>
					<p>claude-faf-mcp and faf-cli publish to npm.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Sep 2025</div>
				<div class="timeline-event">
					<h4>faf.one goes live</h4>
					<p>The FAF website launches at faf.one.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Oct 2025</div>
				<div class="timeline-event">
					<h4>Anthropic merge</h4>
					<p>Anthropic merges claude-faf-mcp into its curated MCP servers list (<a href="https://github.com/modelcontextprotocol/servers/pull/2759" target="_blank" rel="noopener">#2759</a>).</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Oct 2025</div>
				<div class="timeline-event">
					<h4>IANA registration</h4>
					<p><code>application/vnd.faf+yaml</code> is registered.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">May 2026</div>
				<div class="timeline-event">
					<h4>IANA: memory format</h4>
					<p><code>application/vnd.fafm+yaml</code> is registered.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Jun 2026</div>
				<div class="timeline-event">
					<h4>IANA: agent card format</h4>
					<p><code>application/vnd.fafa+yaml</code> is registered.</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Sep 2026</div>
				<div class="timeline-event">
					<h4>Awesome Claude Code</h4>
					<p>faf-cli is <a href="https://github.com/hesreallyhim/awesome-claude-code/pull/2703" target="_blank" rel="noopener">listed</a> (#2703).</p>
				</div>
			</div>
			
			<div class="timeline-entry">
				<div class="timeline-date">Dec 2026</div>
				<div class="timeline-event">
					<h4>Faf One, Inc.</h4>
					<p>Incorporated in Delaware.</p>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="press-contact">
	<div class="container">
		<div class="contact-box">
			<h2>Media Contact</h2>
			<div class="contact-info">
				<div class="contact-item">
					<strong>Email:</strong>
					<a href="mailto:team@faf.one">team@faf.one</a>
				</div>
				<div class="contact-item">
					<strong>Website:</strong>
					<a href="https://faf.one">faf.one</a>
				</div>
			</div>
			
			<div class="social-links">
				<a href="https://github.com/Wolfe-Jam/faf" target="_blank" class="social-link">⭐ GitHub</a>
				<a href="https://x.com/wolfe_jam" target="_blank" rel="noopener" class="social-link">X (Twitter)</a>
			</div>
			
			<p class="contact-note">
				For interviews, comments, or additional information, please contact us via email.
				High-resolution assets and additional materials available upon request.
			</p>
		</div>
	</div>
</section>

<style>
	.container {
		max-width: 960px;
		padding: 0 1rem;
	}


	.press-hero {
		background: var(--faf-black);
		color: var(--faf-white);
		padding: 4rem 0;
		text-align: center;
		border-bottom: 3px solid var(--faf-orange);
	}
	
	.press-hero h1 {
		font-size: 3rem;
		margin-bottom: 1rem;
		font-weight: 900;
	}

	.press-release-link {
		margin-top: 2rem;
	}

	.press-release-link {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		justify-content: center;
	}

	.btn-press-release {
		display: inline-block;
		padding: 0.75rem 1.5rem;
		background: var(--faf-orange);
		color: white;
		text-decoration: none;
		font-weight: 700;
		border-radius: 8px;
		transition: all 0.3s ease;
		font-size: 1rem;
	}

	.btn-press-release.secondary {
		background: transparent;
		color: var(--faf-orange);
		border: 2px solid var(--faf-orange);
	}
	
	.subtitle {
		font-size: 1.25rem;
		color: var(--faf-orange);
		font-weight: 600;
	}
	
	.press-intro {
		padding: 4rem 0;
		background: var(--faf-surface);
	}
	
	.intro-box {
		margin: 0 auto;
	}
	
	.intro-box h2 {
		font-size: 2rem;
		margin-bottom: 1.5rem;
		color: var(--faf-black);
	}
	
	.lead {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 1rem;
		color: var(--faf-black);
	}
	
	.intro-box p {
		font-size: 1.125rem;
		line-height: 1.6;
		color: #666;
	}
	
	.press-facts {
		padding: 4rem 0;
		background: var(--faf-section-alt);
	}
	
	.press-facts h2 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 3rem;
		color: var(--faf-black);
	}
	
	.facts-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	
	.fact-card {
		background: var(--faf-surface);
		padding: 2rem;
		border-radius: 8px;
		text-align: center;
		border: 2px solid #e0e0e0;
	}
	
	.fact-card-wide {
		grid-column: 1 / -1;
	}
	
	.fact-card h3 {
		font-size: 0.875rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #666;
		margin-bottom: 0.5rem;
	}
	
	.fact-card p {
		font-size: 1.5rem;
		font-weight: 900;
		color: var(--faf-orange);
		margin: 0;
		font-family: var(--font-mono);
	}
	
	.press-achievements {
		padding: 4rem 0;
		background: var(--faf-surface);
	}
	
	.press-achievements h2 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 3rem;
		color: var(--faf-black);
	}
	
	.achievements-list {
		margin: 0 auto;
	}
	
	.achievement {
		display: flex;
		gap: 1.5rem;
		margin-bottom: 2rem;
		padding: 1.5rem;
		background: var(--faf-section-alt);
		border-radius: 8px;
	}
	
	.achievement-icon {
		font-size: 2rem;
		flex-shrink: 0;
	}
	
	.achievement-content h3 {
		margin: 0 0 0.5rem 0;
		color: var(--faf-black);
		font-size: 1.25rem;
	}
	
	.achievement-content p {
		margin: 0;
		color: #666;
	}
	
	.press-quotes {
		padding: 4rem 0;
		background: var(--faf-black);
		color: var(--faf-white);
	}
	
	.press-quotes h2 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 3rem;
	}
	
	.quotes-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	
	.quote-card {
		background: rgba(255, 255, 255, 0.05);
		padding: 2rem;
		border-radius: 8px;
		border-left: 4px solid var(--faf-orange);
	}
	
	.quote-card h3 {
		margin: 0 0 1rem 0;
		color: var(--faf-orange);
	}
	
	.quote-card blockquote {
		margin: 0 0 1rem 0;
		font-style: italic;
		line-height: 1.6;
	}
	
	.quote-card cite {
		display: block;
		text-align: right;
		font-size: 0.875rem;
		opacity: 0.7;
	}
	
	.press-assets {
		padding: 4rem 0;
		background: var(--faf-surface);
	}
	
	.press-assets h2 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 3rem;
		color: var(--faf-black);
	}
	
	.assets-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
	}
	
	.asset-card {
		text-align: center;
	}
	
	.asset-preview {
		height: 120px;
		background: #f8f8f8;
		border: 2px solid #e0e0e0;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 1rem;
		font-size: 2rem;
		font-weight: 900;
	}
	
	.logo-preview {
		color: var(--faf-orange);
		font-size: 2.5rem;
	}
	
	.color-preview {
		display: flex;
		gap: 0.5rem;
		padding: 2rem;
	}
	
	.color-swatch {
		width: 30px;
		height: 30px;
		border-radius: 50%;
	}
	
	.color-swatch.orange {
		background: var(--faf-orange);
	}
	
	.color-swatch.black {
		background: var(--faf-black);
	}
	
	.color-swatch.white {
		background: var(--faf-surface);
		border: 2px solid #e0e0e0;
	}
	
	.screenshot-preview {
		background: linear-gradient(135deg, var(--faf-orange) 0%, #ff8a65 100%);
		color: white;
	}
	
	.doc-preview {
		font-size: 3rem;
	}
	
	.asset-card h3 {
		margin: 0 0 0.5rem 0;
		color: var(--faf-black);
	}
	
	.asset-card p {
		margin: 0 0 1rem 0;
		color: #666;
		font-size: 0.875rem;
	}
	
	.btn-download {
		padding: 0.5rem 1.5rem;
		background: var(--faf-orange);
		color: white;
		border: none;
		border-radius: 6px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s ease;
	}
	
	.btn-download:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 8px rgba(0,0,0,0.2);
	}
	
	.press-timeline {
		padding: 4rem 0;
		background: var(--faf-section-alt);
	}
	
	.press-timeline h2 {
		text-align: center;
		font-size: 2rem;
		margin-bottom: 3rem;
		color: var(--faf-black);
	}
	
	.timeline-container {
		margin: 0 auto;
		position: relative;
		padding-left: 150px;
	}
	
	.timeline-container::before {
		content: '';
		position: absolute;
		left: 120px;
		top: 0;
		bottom: 0;
		width: 3px;
		background: var(--faf-orange);
	}
	
	.timeline-entry {
		display: flex;
		gap: 2rem;
		margin-bottom: 2rem;
		position: relative;
	}
	
	.timeline-date {
		position: absolute;
		left: -150px;
		width: 100px;
		text-align: right;
		font-weight: 900;
		color: var(--faf-orange);
		font-size: 0.875rem;
	}
	
	.timeline-event {
		background: var(--faf-surface);
		padding: 1.5rem;
		border-radius: 8px;
		flex: 1;
	}
	
	.timeline-event h4 {
		margin: 0 0 0.5rem 0;
		color: var(--faf-black);
	}
	
	.timeline-event p {
		margin: 0;
		color: #666;
		font-size: 0.925rem;
	}
	
	.press-contact {
		padding: 4rem 0;
		background: var(--faf-surface);
	}
	
	.contact-box {
		max-width: 600px;
		margin: 0 auto;
		text-align: center;
	}
	
	.contact-box h2 {
		font-size: 2rem;
		margin-bottom: 2rem;
		color: var(--faf-black);
	}
	
	.contact-info {
		margin-bottom: 2rem;
	}
	
	.contact-item {
		margin-bottom: 1rem;
		font-size: 1.125rem;
	}
	
	.contact-item strong {
		color: var(--faf-black);
		margin-right: 0.5rem;
	}
	
	.contact-item a {
		color: var(--faf-orange);
		text-decoration: none;
		font-weight: 600;
	}
	
	.contact-item a:hover {
		text-decoration: underline;
	}
	
	.social-links {
		display: flex;
		justify-content: center;
		gap: 1rem;
		margin: 2rem 0;
	}
	
	.social-link {
		padding: 0.5rem 1.5rem;
		background: var(--faf-black);
		color: var(--faf-white);
		text-decoration: none;
		border-radius: 6px;
		font-weight: 600;
		transition: all 0.2s ease;
	}
	
	.social-link:hover {
		background: var(--faf-orange);
		transform: translateY(-2px);
	}
	
	.contact-note {
		font-size: 0.875rem;
		color: #666;
		font-style: italic;
		margin-top: 2rem;
	}
	
	@media (max-width: 968px) {
		.facts-grid,
		.quotes-grid {
			grid-template-columns: 1fr;
		}
		
		.assets-grid {
			grid-template-columns: repeat(2, 1fr);
		}
		
		.timeline-container {
			padding-left: 40px;
		}
		
		.timeline-container::before {
			left: 10px;
		}
		
		.timeline-date {
			position: static;
			margin-bottom: 0.5rem;
		}
		
		.timeline-entry {
			flex-direction: column;
		}
	}
	
	@media (max-width: 600px) {
		.press-hero h1 {
			font-size: 2rem;
		}
		
		.assets-grid {
			grid-template-columns: 1fr;
		}
		
		.social-links {
			flex-direction: column;
		}
	}
</style>
