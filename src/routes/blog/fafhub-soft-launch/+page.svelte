<script lang="ts">
	import { buildShareIntent } from '#lib/shareIntent.js';

	const shareText = `fafHub is live.

GitHub hosts the code. fafHub hosts its context.

One call returns a public repo's facts, with a score, pinned to a commit.`;
	const shareUrl = 'https://faf.one/blog/fafhub-soft-launch';
	const xIntent = buildShareIntent({ text: shareText, url: shareUrl });
</script>

<svelte:head>
	<title>fafHub is live: GitHub hosts the code, fafHub hosts its context | FAF</title>
	<meta name="description" content="fafHub is live in a soft launch. Give it a public GitHub repo and one call returns the project&#x27;s facts as a small typed file, with a score, pinned to a commit. Listing a repo is free." />
	<meta property="og:title" content="fafHub is live: GitHub hosts the code, fafHub hosts its context" />
	<meta property="og:description" content="fafHub is live in a soft launch. Give it a public GitHub repo and one call returns the project&#x27;s facts as a small typed file, with a score, pinned to a commit. Listing a repo is free." />
	<meta property="og:type" content="article" />
	<meta property="og:image" content="https://faf.one/blog/fafhub-soft-launch-hero.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://faf.one/blog/fafhub-soft-launch-hero.png" />
</svelte:head>

<div class="blog-post">
	<header class="post-header">
		<div class="breadcrumb">
			<a href="/">Home</a> / <a href="/blog">Blog</a> / fafHub is live
		</div>

		<h1>fafHub is live: GitHub hosts the code, fafHub hosts its context</h1>
		<div class="meta">
			<time datetime="2026-12-28">December 28, 2026</time>
			<span class="separator">•</span>
			<span class="category launch">Launch</span>
		</div>
	</header>

	<div class="hero-image">
		<video
			src="/blog/fafhub-soft-launch.mp4"
			poster="/blog/fafhub-soft-launch-hero.png"
			width="1200"
			height="630"
			autoplay
			loop
			muted
			playsinline
			aria-label="8-second film: the fafHub logo, a smiley joined by two lines to an orange dot and a cyan dot. GitHub hosts the code. fafHub hosts its context. fafhub.one. Fast track: free."
		></video>
	</div>

	<article class="post-content">
		<section class="intro">
			<p class="lead"><strong>TL;DR:</strong> <a href="https://fafhub.one">fafHub</a> is live in a soft launch. Give it a public GitHub repo and one call returns the project's facts as a small typed file, with a score, pinned to a commit. Listing a repo is free.</p>
		</section>

		<section>
			<h2>The problem</h2>
			<p>An agent that meets a repo for the first time has to work out what it's looking at. It opens the README, the manifest and the CI folder, and pieces together the language, the project type and how to run the tests. The next agent does the same again.</p>
			<blockquote><strong>The Issue: AI pieces things together, facts, prose, and it guesses. Ask it.</strong></blockquote>
			<p>When AI has to guess, the guess gets used. Over time that guess can change, and that causes silent drift.</p>
			<p>Many projects are built on these guesses, and nobody is checking them, because they aren't written down in the repo. They're the lines and meanings AI infers across a project. FAF stops that drift with a confirmed fact.</p>
			<p>The language, stack, project type, build and tests can be written down once, given an address, and fetched in seconds, on demand.</p>
		</section>

		<section>
			<h2>One call</h2>
			<pre><code>{`curl https://fafhub.one/github.com/honojs/hono@602ee77`}</code></pre>
			<p>The answer is a <code>.faf</code> file: a small YAML file with a schema of structured facts that define a project's context for AI. The format is IANA-registered (<code>application/vnd.faf+yaml</code>). Part of hono's:</p>
			<pre><code>{`project:
  name: hono
  goal: ""
  main_language: TypeScript
  type: library  # found: package.json main (no bin)
commands:
  build: pnpm run build
  test: pnpm run test
  lint: pnpm run lint`}</code></pre>
			<p>The score and the commit come back in the response headers: add <code>-i</code> to see them.</p>
			<p>At that commit, hono's README.md and package.json come to 16,231 bytes. The fafHub answer is 1,053. It's a first read, not a replacement: the files say more.</p>
		</section>

		<section>
			<h2>Why hono's score went down</h2>
			<p>FAF scores context. It uses slots: the language, the build, the goal, who it's for, why it exists. A slot is filled or it's empty, and the score is how many are filled.</p>
			<p>Many repos have .md files and hope AI will work out the rest. We score the context, so you and AI can both see what's missing.</p>
			<p>At first we tried to fill the slots automatically (more about that below). hono, a web framework, shows what happened. Its score on fafHub was 67%, then 58, and now it's 33%:</p>
			<pre><code>{`curl https://fafhub.one/github.com/honojs/hono/log`}</code></pre>
			<p>hono didn't get worse. fafHub stopped guessing.</p>
			<p>An early version pasted hono's GitHub tagline into two different slots, and gave <code>npm run build</code> for a project that uses pnpm. Those slots were full, so the score was higher. The file wasn't better.</p>
			<p>33% is the lowest of the three: 4 of the 12 slots that apply to a library are filled. But it's the truth, and that's all that counts with FAF.</p>
			<p>Guesses are no longer used for the project owner's answers. fafHub fills in what the code declares and leaves the rest empty. A blank goal now means one thing: the owner hasn't answered yet. So a well-known repo can score low, and it says nothing about the quality of the project.</p>
			<p>That's why we build context with the human owning this part of the loop, not half-heartedly in it.</p>
			<blockquote><strong>Own your project, and tell AI about it as best you can. AI will reward you with better code.</strong></blockquote>
			<p>When the project owner fills in the rest, it shows. faf-cli's own file scores 100%:</p>
			<pre><code>{`curl -sI https://fafhub.one/github.com/Wolfe-Jam/faf-cli@1280fbc | grep -i '^x-faf-s'`}</code></pre>
			<pre><code>{`x-faf-score: 100
x-faf-source-sha: 1280fbc9d07da6b1fc8f57cfad2e3fea05db64a7`}</code></pre>
			<p>Drop the <code>-I</code> and the <code>grep</code> to get the file itself.</p>
			<p>The score can be checked: run <code>faf score</code> on the same file and the number is the same.</p>
		</section>

		<section>
			<h2>What we learned about 100%</h2>
			<p>faf-cli used to chase 100% without asking anyone. <code>faf auto</code> read the README and the package file, and filled in every blank it could. It got there, too. But we weren't happy with the six W's that define the goal: who, what, why, where, when and how. They're the questions only the project owner can really answer. Some of the answers were guesses, and a guess can be wrong.</p>
			<p>A poor guess can be worse than a lower score. A low score is there for a reason, one that can be clearly seen and addressed. A 100% score can be assumed to be great. But what is actually written in a slot, who confirmed it and when are vital for fresh, effective context.</p>
			<blockquote><strong>Lesson: A low score tells you what to fix.</strong></blockquote>
			<p>So we stopped trying to do it without the human, and made the human part the good part. We discovered that an interview is fun. Run <code>faf go</code> in the terminal, or let Claude ask the questions. The suggestions are collected from your repo, and each one shows its source. They're not guesses anymore, because nothing is used until you say so. They're only there to help. You decide what each one says, and you confirm it. One key or one click, and it's a human-verified slot that counts toward the score. When project.faf is committed, git shows who committed each answer, and when.</p>
			<p>That works at the start of a project, or as a review of one that already exists. AI brings what the code can tell it. The human brings what only they know. Together, the score can go from a low number all the way to 100%, and every answer in it is one somebody stands behind.</p>
			<p>When the goal is described by the six W's, AI can tailor every decision in the code to that goal, while being reminded of the language, stack, build and tests at the same time.</p>
			<p>fafHub now works the same way. It fills in what the code declares and leaves the rest for the project owner. With Fast track, we go through those answers with you.</p>
		</section>

		<section>
			<h2>Pinned to the code</h2>
			<p>Every answer names the commit it describes. There's a new version only when the facts change, and the log keeps each one, including the ones that scored higher.</p>
		</section>

		<section>
			<h2>Alongside AGENTS.md</h2>
			<p>AGENTS.md tells an agent how to work in a repo. fafHub tells it what the project is. Most repos benefit from both. FAF defines. AGENTS.md instructs. AI codes.</p>
		</section>

		<section>
			<h2>What a soft launch means</h2>
			<ul>
				<li><strong>It works today</strong> for public GitHub repos, free. Advanced, launching soon, works on all repos, public and private.</li>
				<li><strong>Very large repos may not answer yet.</strong></li>
				<li><strong>fafHub starts with <code>library</code>, then adjusts the type to match what it finds.</strong> The file names the signal it used, or says it's a fallback, so you can check it. It can be wrong, even for well-known projects. Reports help.</li>
				<li><strong>Coming next:</strong> receipts per commit, and Advanced, a monthly plan for teams that want their context kept in step with the code. Want early access? Email "Join the testing" and add a note if you wish to: <a href="mailto:team@faf.one?subject=Join%20the%20testing">team@faf.one</a>.</li>
			</ul>
		</section>

		<section>
			<h2>Get a repo listed</h2>
			<p>Fast track is free. Send a repo at <a href="https://fafhub.one/#fast-track" target="_blank" rel="noopener">fafhub.one</a>, and we set up the listing and fill it in with you. It's done by hand for now, on purpose: the first owners shape what comes next.</p>
			<p>A repo that already has a <code>project.faf</code> needs nothing: fafHub serves it as it is.</p>
			<p>Help guide what we build. Comments and suggestions welcome: <a href="mailto:team@faf.one">team@faf.one</a>.</p>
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
		color: #0a0a0a; /* literal-ok: Launch pill text, paired with its category bg */
	}
	.category.launch {
		background: #00d4d4; /* literal-ok: Launch category colour */
	}

	.hero-image {
		border-radius: 12px;
		overflow: hidden;
		margin: 0 0 2.5rem;
	}
	.hero-image video {
		display: block;
		width: 100%;
		height: auto;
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

	.post-content pre {
		background: var(--faf-solid-bg);
		color: var(--faf-solid-fg);
		padding: 1.1rem 1.25rem;
		border-radius: 8px;
		overflow-x: auto;
		font-size: 0.9rem;
		line-height: 1.6;
		margin: 0 0 1.25rem;
	}
	.post-content pre code {
		background: none;
		color: inherit;
		padding: 0;
	}
	.post-content :not(pre) > code {
		font-family: 'SF Mono', 'Fira Code', Consolas, monospace;
		background: var(--faf-surface);
		color: var(--faf-black);
		padding: 0.15rem 0.4rem;
		border-radius: 4px;
		font-size: 0.9em;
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
