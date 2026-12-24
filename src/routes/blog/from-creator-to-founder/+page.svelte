<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';

	const shareText = `Model. Context. Protocol. One developer focused on Context.

Before project.faf there was .prj, a project file for textile designers, built on the Amiga's IFF.

From Creator to Founder: the story of FAF and Faf One, Inc.`;
	const shareUrl = 'https://faf.one/blog/from-creator-to-founder';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>From Creator to Founder | Faf One, Inc.</title>
	<meta name="description" content="FAF has a company. Faf One, Inc. was incorporated in Delaware on December 21, 2026. This is how a small YAML file got there." />
	<meta property="og:title" content="From Creator to Founder" />
	<meta property="og:description" content="FAF has a company. Faf One, Inc. was incorporated in Delaware on December 21, 2026. This is how a small YAML file got there." />
	<meta property="og:type" content="article" />
	<meta property="og:image" content="https://faf.one/blog/from-creator-to-founder-hero.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://faf.one/blog/from-creator-to-founder-hero.png" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / From Creator to Founder
		</div>

		<h1>From Creator to Founder</h1>
		<p class="subtitle">Model. Context. Protocol. I focused on one.</p>
		<div class="meta">
			<time datetime="2026-12-23">December 23, 2026</time>
			<span class="separator">•</span>
			<span class="category story">Story</span>
		</div>
	</header>

	<div class="video-frame">
		<video
			src="/blog/from-creator-to-founder.mp4"
			poster="/blog/from-creator-to-founder-poster.png"
			controls
			autoplay
			loop
			muted
			playsinline
			aria-label="17-second film: the FAF Creator badge under the words From Creator to Founder, then at the center of a wheel of AI tools, then rolling along the download curve to 250,000 plus; it ends on the FAF smiley winking above Faf One, Inc."
		></video>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead"><strong>TL;DR:</strong> FAF has a company. Faf One, Inc. was incorporated in Delaware on December 21, 2026, and I'm its Founder and Principal Engineer. This is how a small YAML file got there.</p>
		</section>

		<section>
			<h2>Three words</h2>
			<p><strong>Model</strong>: some of the biggest companies in the world provide these, and some new ones too.</p>
			<p><strong>Protocol</strong>: a thousand engineering teams turned up, and then some.</p>
			<p><strong>Context</strong>: tumbleweed.</p>
			<p>I was never going to do Model or Protocol. Transport, auth and security are not my bag. That left Context, and to me Context was the whole gig.</p>
		</section>

		<section>
			<h2>Before FAF, there was .prj</h2>
			<p>I knew formats from the Commodore Amiga's IFF (.iff), the Interchange File Format: one container any program could read, so a picture made in one program opened in the next.</p>
			<p>We were developing CAD/CAM for textiles. APSO Textile Designer was the core, and Carpet, Jacquard and others were built from it: first on the Commodore Amiga, then written from scratch on Windows NT. It was 1994.</p>
			<p>Designers have multiple ideas, motifs and partial designs, and they compose. So we extended the IFF itself into a .prj, a project file, with a shelf. The shelf could hold 99 separate items. (We set it that way; it's actually unlimited.)</p>
			<p>.prj is still used today. I got a message about one a few weeks ago.</p>
			<p>Developing CAD products also taught me to tell the core programmers exactly what we wanted. Now the new coder was AI, and context was the only way to help it understand.</p>
		</section>

		<section>
			<h2>The format I went looking for</h2>
			<p>A structured, machine-readable file for AI seemed so obvious that I went looking for it. I couldn't find one. Not from the AI companies, not from Microsoft. Google, surely? Even an old one? No, nothing.</p>
			<p>I still can't believe it, to be honest.</p>
		</section>

		<section>
			<h2>So I made one</h2>
			<p>YAML, because I like it, and more importantly, because people and machines can both read it. A schema, because schemas just make sense to me.</p>
			<p>I called it FAF: Foundational AI-context Format. (And joked: stop faffing about with AI.)</p>
			<p>Was .prj in my mind when I made project.faf? I would say it was subliminal. I didn't connect the dots back to designs.prj until later, when I added tabs to FAF.</p>
			<p>.faf is one schema. Later I added multiple schemas, so it can have additional tabs. On MCPaaS, for example, there is a tab for the project and a tab for memory, so you can store more than just project facts. It's fully extensible, like .prj decades before it.</p>
			<p>It's the shelf again. By this point I was designing a multi-purpose file, and extending it, just as we had with the IFF.</p>
			<p>With Claude it was gradual, and then one day I asked it, and to my amazement got:</p>
			<blockquote>"It's so logical [.faf] if it didn't exist, AI would have built it itself"</blockquote>
			<p>Claude got it!</p>
			<p>FAF's day one is August 29, 2025. The faf.one domain was registered at 05:40 UTC, and the faf-cli repo was created two minutes later.</p>
		</section>

		<section>
			<h2>What it does</h2>
			<p><code>project.faf</code> is a small YAML file with a schema of structured facts that define a project's context for AI.</p>
			<p>AI gets it immediately (and we are talking milliseconds to read a .faf). It opens the file and knows the stack, the goal and who it's for. I built a deterministic scoring engine, and at 100%, the facts are done, so AI can get on with the coding.</p>
			<p>Instructions go where they belong: AGENTS.md for the project, CLAUDE.md for your global preferences.</p>
		</section>

		<section>
			<h2>How it was built</h2>
			<p>Old school, in the terminal, with Claude Code in there with me. I was on Claude 3.5 early. Then 3.7 came out and I thought it was Christmas.</p>
			<p>The format → the engine → the CLI → the tools → <strong>MCP.</strong></p>
			<ul>
				<li><strong>October 2025:</strong> claude-faf-mcp was merged into Anthropic's MCP servers list, #2759.</li>
				<li><strong>October 30, 2025:</strong> IANA registered <code>.faf</code>, for context.</li>
				<li><strong>May 13, 2026:</strong> <code>.fafm</code>, for memory.</li>
				<li><strong>June 26, 2026:</strong> <code>.fafa</code>, for agents.</li>
			</ul>
		</section>

		<section>
			<h2>Being heard</h2>
			<p>The hardest part wasn't technical. It was being heard.</p>
			<p>I had built real proof for some of the big AI companies, and getting a reply was extremely difficult. At the time I could not understand it. I do now: teams were changing, companies were changing hands, and some had become so big that it's very difficult to be heard, no matter what you have.</p>
			<p>Then I applied to be an Ambassador at the <a href="/blog/aaif-ambassador">Agentic AI Foundation</a>. I did not expect anything. On June 23, an email arrived: the Ambassador Handbook. I was in.</p>
			<p>It gave me a place to share and teach, in a vendor-neutral way, and it has worked. I'm now a <a href="/blog/aaif-principal-ambassador">Principal Ambassador, Level 7</a>, and the audience is real, strong and growing.</p>
		</section>

		<section>
			<h2>250,000</h2>
			<p>I had cautiously mapped out 100,000 downloads for 2026. On December 7, remarkably, we hit 250,000. Today, as I write, we are at 271.7k (the faf.one banner reads it daily).</p>
			<p>Some people ask what the drop is in <a href="/blog/two-hundred-fifty-thousand">the curve</a>. It's a correction: I found out PyPI has "mirrors", so I reduced the numbers. FAF don't lie.</p>
			<p>Passing 250,000 was the final catalyst.</p>
		</section>

		<section>
			<h2>Why a company</h2>
			<p>On December 21, Faf One, Inc. was incorporated in Delaware.</p>
			<p>It was time.</p>
			<p>Startup programs are for companies, not solo devs. Some of the platforms FAF works with want an organization on the other side, too. And many people approach me. Now there's a company for them to talk to, one that can work with sponsors and investors, and build FAF up as it deserves.</p>
			<p>Oh, and a paycheck would be nice one day. It's been self-funded to date.</p>
			<p>What doesn't change: the format is open, and faf-cli is MIT-licensed and free forever, for everyone.</p>
		</section>

		<section>
			<h2>What's next</h2>
			<p>In 2027, I'd like Faf One, Inc. to run fafHub, the place for context to live. It will work alongside Git and be free for all, with Advanced features for monthly users, teams and organizations.</p>
			<p>faf-cli and the FAF MCP servers stay open source.</p>
			<p>And I'd like a small team to work with.</p>
			<p>FAF's news will be on <a href="https://www.linkedin.com/company/faf-one-inc/" target="_blank" rel="noopener">the Faf One, Inc. page on LinkedIn</a> from January.</p>
			<p>So, to put this into context, I'm going nowhere.</p>
			<p><strong>Start yours:</strong> <code>bunx faf-cli init</code></p>
		</section>

		<section class="share-section">
			<a href={xIntent} target="_blank" rel="noopener" class="share-btn">Post on X</a>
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
		color: #fff; /* literal-ok: Story pill text, paired with its category bg */
	}
	.category.story {
		background: #8B5A2B; /* literal-ok: Story category colour */
	}

	.video-frame {
		border-radius: 12px;
		overflow: hidden;
		max-width: 540px;
		margin: 0 auto 2.5rem;
	}
	.video-frame video {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
	}

	.post-content blockquote {
		margin: 1.5rem 0;
		padding: 0.4rem 1.25rem;
		border-left: 4px solid var(--faf-orange);
		font-size: 1.25rem;
		line-height: 1.6;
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
		border-left: 4px solid var(--faf-orange);
		padding: 1.25rem 1.5rem;
		border-radius: 0 8px 8px 0;
	}
	.post-content ul {
		line-height: 1.9;
		padding-left: 1.25rem;
	}

	.share-section {
		text-align: center;
		margin: 3rem 0 2rem;
	}
	.post-content a.share-btn {
		display: inline-block;
		background: var(--faf-solid-bg);
		color: var(--faf-solid-fg);
		padding: 0.75rem 2rem;
		border-radius: 999px;
		text-decoration: none;
		font-weight: 600;
	}
	.share-btn:hover {
		opacity: 0.85;
	}

	@media (max-width: 600px) {
		.post-header h1 {
			font-size: 2rem;
		}
	}
</style>
