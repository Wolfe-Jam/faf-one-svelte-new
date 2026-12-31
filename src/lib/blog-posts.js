// The blog index: one list, newest first. The blog page (/blog) and the homepage ticker both
// read it, so a post added here shows in both. Fields: slug, title, date, timestamp, excerpt,
// emoji, category; optional version (the monospace clue), label (Custom pill), theme, and
// ticker (a short line for the homepage ticker when the title alone isn't enough).

export const posts = [
	{
		slug: 'blog/facts-edition',
		title: 'The Facts Edition',
		version: 'faf-cli v8.20.0',
		date: 'December 30, 2026',
		timestamp: '2026-12-30',
		excerpt:
			'faf check --facts tests project.faf against the repo: each fact matches, is a question for you, or is one only you can confirm.',
		emoji: '🔎',
		category: 'Release',
		ticker: 'The Facts Edition — faf check --facts tests project.faf against the repo'
	},
	{
		slug: 'blog/one-word-edition',
		title: 'The One Word Edition',
		version: 'faf-cli v8.19.0',
		date: 'December 29, 2026',
		timestamp: '2026-12-29',
		excerpt:
			"Type faf in any project: it writes project.faf from the repo, scores it, and asks if you'd like to take it to 100%.",
		emoji: '☝️',
		category: 'Release',
		ticker: 'The One Word Edition — type faf: project.faf written, scored, and the way to 100% offered'
	},
	{
		slug: 'blog/fafhub-soft-launch',
		title: "fafHub is live: GitHub hosts the code, fafHub hosts its context",
		date: 'December 28, 2026',
		timestamp: '2026-12-28',
		excerpt:
			"fafHub is live in a soft launch. Give it a public GitHub repo and one call returns the project's facts as a small typed file, with a score, pinned to a commit.",
		emoji: '☑️',
		category: 'Launch',
		ticker: 'fafHub is live: GitHub hosts the code, fafHub hosts its context'
	},
	{
		slug: 'blog/from-creator-to-founder',
		title: 'From Creator to Founder',
		date: 'December 23, 2026',
		timestamp: '2026-12-23',
		excerpt:
			"Model. Context. Protocol. I focused on one. The story of FAF, from .prj on the Amiga to Faf One, Inc.",
		emoji: '🧡',
		category: 'Story',
		ticker: 'From Creator to Founder: Faf One, Inc. is official'
	},
	{
		slug: 'blog/shipped-this-week-2026-12-18',
		title: 'Shipped this Week — Dec 18, 2026',
		version: 'December 12 – 18, 2026',
		date: 'December 18, 2026',
		timestamp: '2026-12-18',
		excerpt:
			"Seven releases this week. The headline is faf-cli v8.18.0, The Jira Edition: a Jira project gets its own app type, and the app-type table is public.",
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/project-root-edition',
		title: 'The Project Root Edition',
		version: 'claude-faf-mcp v7.4.0 · faf-mcp v4.4.0 · grok-faf-mcp v2.3.0',
		date: 'December 16, 2026',
		timestamp: '2026-12-16',
		excerpt:
			"claude-faf-mcp 7.4.0, faf-mcp 4.4.0 and grok-faf-mcp 2.3.0 write a new project.faf only in a project's root folder.",
		emoji: '🌱',
		category: 'Release',
		ticker: 'The Project Root Edition — three FAF MCPs write project.faf only in the project root'
	},
	{
		slug: 'blog/shipped-this-week-2026-12-11',
		title: 'Shipped this Week — Dec 11, 2026',
		version: 'December 5 – 11, 2026',
		date: 'December 11, 2026',
		timestamp: '2026-12-11',
		excerpt:
			"Three faf-cli releases this week. The headline is v8.16.0, The Root Edition: project.faf is created only in the repo's root folder.",
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/root-edition',
		title: 'The Root Edition',
		version: 'faf-cli v8.16.0',
		date: 'December 11, 2026',
		timestamp: '2026-12-11',
		excerpt:
			"project.faf is created only in the repo's root folder, and its language and type come from the code itself.",
		emoji: '🌱',
		category: 'Release',
		ticker: 'The Root Edition — project.faf only in the repo’s root folder; language and type from the code'
	},
	{
		slug: 'blog/aaif-principal-ambassador',
		title: 'Principal Ambassador',
		date: 'December 10, 2026',
		timestamp: '2026-12-10',
		excerpt:
			"Named a Principal Ambassador (Level 7) by the Agentic AI Foundation, the top level of its Ambassador program. Didn't see this one coming. Honored, and grateful.",
		emoji: '🏛️',
		ticker: 'Principal Ambassador: Level 7 at the Agentic AI Foundation',
		category: 'Foundation'
	},
	{
		slug: 'blog/two-hundred-fifty-thousand',
		title: '250,000 Downloads',
		date: 'December 8, 2026',
		timestamp: '2026-12-08',
		excerpt:
			'250,319 downloads across 36 packages on npm, PyPI and crates.io, crossed on December 7. The last 50,000 took 34 days, the fastest 50,000 yet. Counted straight.',
		emoji: '🏆',
		// Milestone: nothing shipped, so no version clue.
		category: 'Milestone'
	},
	{
		slug: 'blog/every-stack-every-command',
		title: 'The Every Stack and Every Command Editions',
		version: 'faf-cli v8.14.0 · v8.15.0',
		date: 'December 7, 2026',
		timestamp: '2026-12-07',
		excerpt:
			"Every stack faf-cli reads now takes its name, type and description from its own manifest, and gets its build, test and lint commands from what the repo declares, run with its own tools.",
		emoji: '🧰',
		category: 'Release',
		ticker: 'Every Stack + Every Command — faf-cli reads each stack’s manifest and runs its own tools'
	},
	{
		slug: 'blog/shipped-this-week-2026-12-04',
		title: 'Shipped this Week — Dec 4, 2026',
		version: 'Two weeks: November 21 – December 4, 2026',
		date: 'December 4, 2026',
		timestamp: '2026-12-04',
		excerpt:
			'17 releases across 7 apps in two weeks. The one that matters most: faf-cli 8.13.0, The Every Repo Edition. Then The Same Bytes Edition: the MCP servers now write what faf-cli writes.',
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/mcp-same-bytes',
		title: 'The Same Bytes Edition — the MCP servers',
		version: 'faf-mcp v4.3.0 · claude-faf-mcp v7.3.1',
		date: 'December 3, 2026',
		timestamp: '2026-12-03',
		excerpt:
			'Both FAF MCP servers write what faf export and faf sync write: AGENTS.md carries the release gate and CI, CLAUDE.md imports AGENTS.md, and every file names the facts file as found.',
		emoji: '🔁',
		category: 'Release',
		ticker: 'The Same Bytes Edition — faf-mcp and claude-faf-mcp write what the faf CLI writes'
	},
	{
		slug: 'blog/mcp-better-plugin-from-the-registry',
		title: 'A plugin from the registry',
		version: 'mcp-better v0.9.1',
		date: 'December 2, 2026',
		timestamp: '2026-12-02',
		excerpt:
			'Plugins you can install as-is. One MCP Registry entry in, an Agent Plugins folder out, and --check says when the registry has moved on.',
		emoji: '🧩',
		category: 'Release'
	},
	{
		slug: 'blog/mcp-context-card-1-10',
		title: 'mcp-context-card 1.10',
		date: 'November 28, 2026',
		timestamp: '2026-11-28',
		excerpt:
			"MCP server for a project's context (AGENTS.md), memory, and identity — base or drop-in extension. 1.10: AI Catalog v0.9 ids, and discovery that names only a host the operator vouches for.",
		emoji: '🃏',
		version: 'mcp-context-card v1.10.2',
		category: 'Release'
	},
	{
		slug: 'blog/every-repo-edition',
		title: 'The Every Repo Edition',
		version: 'faf-cli v8.13.0',
		date: 'November 26, 2026',
		timestamp: '2026-11-26',
		excerpt:
			'faf auto knows Cargo workspaces and Agent Plugins, and AGENTS.md carries the release gate and the CI checks.',
		emoji: '📦',
		category: 'Release'
	},
	{
		slug: 'blog/five-times-over',
		title: 'Five Times Over',
		date: 'November 26, 2026',
		timestamp: '2026-11-26',
		excerpt:
			'Six weeks after the first count, endpoints with a valid MCP Server Card, outside the largest gateway, rose from 1.7% to 8.5%. And the first count of AI Catalogs: 4,144 found.',
		emoji: '🃏',
		category: 'Story',
		ticker: 'Five Times Over — MCP Server Cards, six weeks on'
	},
	{
		slug: 'blog/one-source-edition',
		title: 'The One Source Edition',
		version: 'faf-cli v8.12.0',
		date: 'November 24, 2026',
		timestamp: '2026-11-24',
		excerpt:
			'Every agent file keeps to its lane: project.faf holds the facts, AGENTS.md instructs, and CLAUDE.md imports it. A deep dive into the three lanes, the import, faf-cli/fetch and the birth certificate.',
		emoji: '🧭',
		category: 'Release',
		ticker: 'The One Source Edition — faf-cli v8.12.0'
	},
	{
		slug: 'blog/claude-faf-mcp-explained',
		title: 'claude-faf-mcp, Explained',
		date: 'November 22, 2026',
		timestamp: '2026-11-22',
		excerpt:
			"claude-faf-mcp keeps project.faf, a small file of your project's facts, and writes it into CLAUDE.md, so Claude starts each session knowing your project. FAF defines. MD instructs. AI codes.",
		emoji: '🧡',
		version: 'claude-faf-mcp v7.2.2',
		category: 'Release',
		ticker: 'claude-faf-mcp, Explained — v7.2.2'
	},
	{
		slug: 'blog/project-facts-edition',
		title: 'The Project Facts Edition',
		version: 'faf-cli v8.11.0',
		date: 'November 22, 2026',
		timestamp: '2026-11-22',
		excerpt:
			"The six W's now reach every agent: AGENTS.md points to project.faf, and CLAUDE.md, GEMINI.md, .cursorrules, Copilot and llms.txt carry them, one rule, one line each.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'The Project Facts Edition — faf-cli v8.11.0'
	},
	{
		slug: 'blog/shipped-this-week-2026-11-20',
		title: 'Shipped this Week — Nov 20, 2026',
		version: 'November 16 – 20, 2026',
		date: 'November 20, 2026',
		timestamp: '2026-11-20',
		excerpt:
			'6 releases across 4 apps. The one that matters most: red runs get receipts — with faf-taf-git 2.7.0, a red CI run gets a FAILED receipt too.',
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/shipped-this-week-2026-11-15',
		title: 'Shipped this Week — Nov 15, 2026',
		version: 'November 6 – 15, 2026',
		date: 'November 15, 2026',
		timestamp: '2026-11-15',
		excerpt:
			"8 releases across 4 apps. The one that matters most: AI suggests, you confirm — FAF no longer writes your project's goal or six W's.",
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/gemini-antigravity-edition',
		title: 'The Antigravity Edition 🚀',
		version: 'gemini-faf-mcp v3.3.0',
		date: 'November 14, 2026',
		timestamp: '2026-11-14',
		excerpt:
			'3.3.0 brings gemini-faf-mcp to Antigravity CLI: install it as a plugin and it works in your project. Simple.',
		emoji: '🚀',
		category: 'Release',
		ticker: 'The Antigravity Edition 🚀 — gemini-faf-mcp v3.3.0'
	},
	{
		slug: 'blog/faf-mcp-human-slots-edition',
		title: 'The Human Slots Edition (faf-mcp)',
		version: 'faf-mcp v4.2.0',
		date: 'November 13, 2026',
		timestamp: '2026-11-13',
		excerpt:
			"AI suggests, you confirm. faf-mcp no longer writes your project's goal or six W's: faf_go shows each suggestion with its source, and only what you confirm is written.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'The Human Slots Edition — faf-mcp v4.2.0'
	},
	{
		slug: 'blog/claude-human-slots-edition',
		title: 'The Human Slots Edition (claude-faf-mcp)',
		version: 'claude-faf-mcp v7.2.1',
		date: 'November 13, 2026',
		timestamp: '2026-11-13',
		excerpt:
			"Claude suggests, you confirm. claude-faf-mcp no longer writes your project's goal or six W's: faf_go shows each suggestion with its source, and only what you confirm is written.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'The Human Slots Edition — claude-faf-mcp v7.2.1'
	},
	{
		slug: 'blog/human-slots-edition',
		title: 'The Human Slots Edition',
		version: 'faf-cli v8.10.0',
		date: 'November 13, 2026',
		timestamp: '2026-11-13',
		excerpt:
			"AI suggests, you confirm. faf no longer writes your project's goal or six W's: it suggests them, and you confirm each one in faf go.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'The Human Slots Edition — faf-cli v8.10.0'
	},
	{
		slug: 'blog/agents-md-facts-0-2',
		title: 'agents-md-facts v0.2.0',
		version: 'agents-md-facts v0.2.0',
		date: 'November 11, 2026',
		timestamp: '2026-11-11',
		excerpt:
			'Everything 0.1.0 wrote into AGENTS.md is still written. 0.2.0 adds CI steps, release checks, Python entry points and checks, and what a repo lacks.',
		emoji: '☑️',
		category: 'Release',
		ticker: 'agents-md-facts v0.2.0 — more facts, nothing taken away'
	},
	{
		slug: 'blog/gemini-straight-answers-edition',
		title: 'The Straight Answers Edition, for Gemini',
		version: 'gemini-faf-mcp v3.2.0',
		date: 'November 9, 2026',
		timestamp: '2026-11-09',
		excerpt:
			"Every gemini-faf-mcp failure now reaches your client as an error: MCP's isError is set, the reason text is unchanged, and /faf:setup checks before it creates.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'The Straight Answers Edition — gemini-faf-mcp v3.2.0'
	},
	{
		slug: 'blog/shipped-this-week-2026-11-06',
		title: 'Shipped this Week — Nov 6, 2026',
		version: 'October 30 – November 5, 2026',
		date: 'November 6, 2026',
		timestamp: '2026-11-06',
		excerpt:
			'21 releases across 10 apps. The one that matters most: one rule, now the same in five FAF tools — faf replaces only what it can prove it wrote.',
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/your-files-stay-yours-rust',
		title: 'Your files stay yours, in Rust',
		version: 'rust-faf-mcp v0.9.0',
		date: 'November 6, 2026',
		timestamp: '2026-11-06',
		excerpt:
			"faf_sync keeps your hand-written CLAUDE.md, refuses what it can't write safely, and says so.",
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/gemini-md-stays-yours',
		title: 'Your GEMINI.md stays yours',
		version: 'gemini-faf-mcp v3.1.2',
		date: 'November 5, 2026',
		timestamp: '2026-11-05',
		excerpt:
			"faf_gemini and faf_agents keep your hand-written GEMINI.md and AGENTS.md, and tell you what they couldn't write.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'Your GEMINI.md stays yours — gemini-faf-mcp v3.1.2'
	},
	{
		slug: 'blog/birth-certificate-never-reissued',
		title: 'One birth certificate, never reissued',
		version: 'faf-mcp v4.1.2',
		date: 'November 5, 2026',
		timestamp: '2026-11-05',
		excerpt:
			'faf_write can no longer overwrite the birth certificate or your context files, and faf_dna never issues a second one.',
		emoji: '☑️',
		category: 'Release',
		ticker: 'One birth certificate, never reissued — faf-mcp v4.1.2'
	},
	{
		slug: 'blog/write-once-edition',
		title: 'The Write-Once Edition',
		version: 'faf-cli v8.9.0',
		date: 'November 5, 2026',
		timestamp: '2026-11-05',
		excerpt:
			"A birth certificate that can't be reissued. faf dna --verify checks it against the commit that first saved it. Plus a lighter install, and every command documented.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'The Write-Once Edition — faf-cli v8.9.0'
	},
	{
		slug: 'blog/your-files-stay-yours',
		title: 'Your files stay yours',
		version: 'grok-faf-mcp v2.2.4',
		date: 'November 5, 2026',
		timestamp: '2026-11-05',
		excerpt:
			"faf_sync keeps your hand-written files, writes the context files it names, and tells you what it couldn't write.",
		emoji: '☑️',
		category: 'Release',
		ticker: 'Your files stay yours — grok-faf-mcp v2.2.4'
	},
	{
		slug: 'blog/read-back-edition',
		title: 'The Read-Back Edition',
		version: 'grok-faf-voice v0.6.0',
		date: 'November 4, 2026',
		timestamp: '2026-11-04',
		excerpt: 'Nothing is saved until the holder hears it back and says yes.',
		emoji: '🎙️',
		category: 'Release',
		ticker: 'The Read-Back Edition — grok-faf-voice 0.6.0'
	},
	{
		slug: 'blog/same-bytes-edition',
		title: 'The Same Bytes Edition',
		version: 'faf-zeph v0.1.0',
		date: 'November 3, 2026',
		timestamp: '2026-11-03',
		excerpt:
			'Loads the ZEPH wasm and calls score, validate, tier, and find_section. The wasm in the install is the wasm in the repo.',
		emoji: '✪',
		category: 'Release',
		ticker: 'The Same Bytes Edition — faf-zeph 0.1.0'
	},
	{
		slug: 'blog/two-hundred-thousand',
		title: '200,000 Downloads',
		date: 'November 3, 2026',
		timestamp: '2026-11-03',
		excerpt:
			'200,070 downloads across 36 packages on npm, PyPI and crates.io, counted straight: PyPI without mirrors, no bots. Fireworks came early.',
		emoji: '🏆',
		// Milestone: nothing shipped, so no version clue.
		category: 'Milestone'
	},
	{
		slug: 'blog/receipts-edition',
		title: 'The Receipts Edition',
		version: 'faf-cli v8.7.0',
		date: 'November 1, 2026',
		timestamp: '2026-11-01',
		excerpt:
			'Your Test Receipts, in your terminal: faf taf receipts shows them, taf setup writes the recipe for JavaScript (Jest, Vitest, Bun), Python and Go, and every test run on your default branch gets one, red ones too.',
		emoji: '🧾',
		category: 'Release',
		ticker: 'The Receipts Edition — a deep dive: Test Receipts, in your terminal'
	},
	{
		slug: 'blog/birth-certificate-edition',
		title: 'The Birth Certificate Edition',
		version: 'faf-cli v8.6.0',
		date: 'October 31, 2026',
		timestamp: '2026-10-31',
		excerpt:
			'One birth certificate per project, protected: init --new rebuilds project.faf without touching it, go and edit record every climb, and faf dna --json shows the lineage.',
		emoji: '🧬',
		category: 'Release'
	},
	{
		slug: 'blog/shipped-this-week-2026-10-30',
		title: 'Shipped this Week — Oct 30, 2026',
		version: 'October 23–30, 2026',
		date: 'October 30, 2026',
		timestamp: '2026-10-30',
		excerpt:
			'15 releases across 7 apps. The one that matters most: The Instructions Edition. claude-faf-mcp, faf-mcp and grok-faf-mcp now tell the model how their tools fit together.',
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/instructions-edition',
		title: 'The Instructions Edition',
		version: 'claude-faf-mcp v7.1.0',
		date: 'October 28, 2026',
		timestamp: '2026-10-28',
		excerpt:
			'Three FAF MCP servers now tell the model how their tools fit together: server instructions in initialize, plus faf-cli 8.5.0, which knows a skills repo when it sees one.',
		emoji: '✪',
		category: 'Release',
		ticker: 'The Instructions Edition — claude-faf-mcp · faf-mcp · grok-faf-mcp'
	},
	{
		slug: 'blog/agent-skills-edition',
		title: 'The Agent Skills Edition',
		version: 'faf-cli v8.5.0',
		date: 'October 27, 2026',
		timestamp: '2026-10-27',
		excerpt:
			'faf knows a skills repo when it sees one, and the skills types name their framework: skills is 10 slots, skills-plugin is 14.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/beyond-valid',
		title: 'Beyond Valid: What an Agent Needs From a SKILL.md',
		date: 'October 26, 2026',
		timestamp: '2026-10-26',
		excerpt:
			'A skill can pass the validator and still leave an agent guessing. Six steps, by hand, from a valid SKILL.md to one an agent can choose, run safely and finish.',
		emoji: '☑️',
		category: 'Interop',
		ticker: 'Beyond Valid — what an agent needs from a SKILL.md'
	},
	{
		slug: 'blog/skills-ladder',
		title: "Glue a Skill's Facts Into the Skill",
		version: 'skills-ladder v0.1.1',
		date: 'October 25, 2026',
		timestamp: '2026-10-25',
		excerpt:
			'skills-ladder is on npm. It rates any SKILL.md GOOD, BETTER or BEST. BEST means the skill\'s facts are in a FAF Block.',
		emoji: '☑️',
		category: 'Launch',
		ticker: 'skills-ladder — glue a skill\'s facts into the skill'
	},
	{
		slug: 'blog/skills-edition',
		title: 'The Skills Edition',
		version: 'faf-cli v8.4.0',
		date: 'October 25, 2026',
		timestamp: '2026-10-25',
		excerpt:
			'faf knows skills: a SKILL.md repo is skills (9 slots), one shipped as a plugin is skills-plugin (12).',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/shipped-this-week-2026-10-23',
		title: 'Shipped this Week — Oct 23, 2026',
		version: 'October 17–22, 2026',
		date: 'October 23, 2026',
		timestamp: '2026-10-23',
		excerpt:
			'One launch and three new reads. The one that matters most: Agent Discovery Check v2.0.0, free on the Chrome Web Store. Is this site ready for AI agents? One click tells you.',
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/a-yes-is-not-context',
		ticker: 'Guest post: A yes is not context — what an agent should remember about an approval',
		title: 'A yes is not context',
		date: 'October 22, 2026',
		timestamp: '2026-10-22',
		excerpt:
			'Guest post by Arthur Teboul (DokuTrak). An agent asked a person before emailing a client. What should it keep from that yes? Facts it can prove, decisions only a person can make, and a yes tied to one exact action.',
		emoji: '✉️',
		category: 'Story',
		// Guest posts carry author (+ authorBio); no author = James Wolfe. Read by the blog's Write section.
		author: 'Arthur Teboul',
		authorBio: 'founder of DokuTrak'
	},
	{
		slug: 'blog/agent-discovery-check',
		ticker: 'Agent Discovery Check — is this site ready for AI agents? One click tells you',
		title: 'Agent Discovery Check',
		version: 'Chrome extension v2.0.0',
		date: 'October 21, 2026',
		timestamp: '2026-10-21',
		excerpt:
			"Is this site ready for AI agents? One click tells you: AI Catalog, MCP Server Card, llms.txt and WebMCP tools, each verdict linked to its spec section. Free on the Chrome Web Store.",
		emoji: '☑️',
		category: 'Launch'
	},
	{
		slug: 'blog/shuffle-the-pack',
		title: 'How to Shuffle the Pack',
		date: 'October 21, 2026',
		timestamp: '2026-10-21',
		excerpt:
			'MCP Server Card census reproduction guidance. Three scripts, 166 lines, read-only: run the count yourself, and see the four choices that move the answer from 8.5% to under 3%.',
		emoji: '🃏',
		category: 'Story'
	},
	{
		slug: 'blog/shipped-this-week-2026-10-17',
		title: 'Shipped this Week — Oct 17, 2026',
		version: 'October 10–16, 2026',
		date: 'October 17, 2026',
		timestamp: '2026-10-17',
		excerpt:
			'10 releases across 5 apps. The one that matters most: faf-cli v8.3, The Business Card Edition. Your repo\'s business card now says what the repo is.',
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/business-card-edition',
		title: 'The Business Card Edition',
		version: 'faf-cli v8.3.2',
		date: 'October 17, 2026',
		timestamp: '2026-10-17',
		excerpt:
			'Business cards say what the repo is: a package can be a CLI or a library, from npm, PyPI or crates.io, and only an MCP server gets MCP cards.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/checked-yours',
		title: 'Checked Yours?',
		date: 'Updated October 20, 2026',
		timestamp: '2026-10-20',
		excerpt:
			'We counted every remote MCP server in the registry on October 12 and again on October 20. Hosts with a valid Server Card rose from 1.9% to 2.7%, nearly four times faster than the registry grew.',
		emoji: '☑️',
		category: 'Story'
	},
	{
		slug: 'blog/gemini-new-era-edition',
		ticker: 'The New Era Edition — your project, known to Gemini · in Antigravity',
		title: 'The New Era Edition, for Gemini',
		version: 'gemini-faf-mcp v3.1.0',
		date: 'October 6, 2026',
		timestamp: '2026-10-06',
		excerpt:
			'Glass-box tools: every Gemini tool now says what it does — reads, writes or rewrites — so your client knows when to ask first. In Gemini CLI and Google Antigravity.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/ladder-edition',
		ticker: 'The Ladder Edition — one ladder for every card · context in the cards',
		title: 'The Ladder Edition',
		version: 'faf-cli v8.2.0',
		date: 'October 5, 2026',
		timestamp: '2026-10-05',
		excerpt:
			"One ladder for every card: agent.fafa builds the plain cards, and project.faf adds FAF's context.",
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/grok-new-era-edition',
		ticker: 'The New Era Edition — Context Over MCP · every tool says what it does',
		title: 'The New Era Edition',
		version: 'grok-faf-mcp v2.1.0',
		date: 'October 5, 2026',
		timestamp: '2026-10-05',
		excerpt:
			'Glass-box tools: every Grok tool now says what it does — reads, writes or rewrites — so your client knows when to ask first. New card, new look at grok.faf.one.',
		emoji: '✪',
		category: 'Grok'
	},
	{
		slug: 'blog/faf-kernel-always33',
		ticker: 'One kernel, every score — 54 of 54 scores agree',
		title: 'One kernel, every score, Part VI',
		version: 'faf-kernel v1.1.1',
		date: 'September 30, 2026',
		timestamp: '2026-09-30',
		excerpt:
			'The youngest piece is the engine under all of them. 9 public project.faf files through 6 engines: the kernel, faf-cli, Python and three hosted MCP routes. 54 of 54 scores agree.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/python-edge-always33-edition',
		ticker: 'The Always33 Edition, Part V — the same score in Python and at the edge',
		title: 'The Always33 Edition, Part V',
		version: 'faf-python-sdk v2.0.0',
		date: 'September 30, 2026',
		timestamp: '2026-09-30',
		excerpt:
			'Beyond JavaScript, out to the edge. faf-python-sdk v2 matches the kernel on 845 of 845 files, and mcpaas.live v1.8 scores every hosted route with it: the same score in Python and at the edge.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/gemini-grok-always33-edition',
		ticker: 'The Always33 Edition, Part IV — the same score in Gemini and Grok',
		title: 'The Always33 Edition, Part IV',
		version: 'gemini-faf-mcp v3.0.0',
		date: 'September 30, 2026',
		timestamp: '2026-09-30',
		excerpt:
			'Same score in Gemini and Grok. gemini-faf-mcp v3 and grok-faf-mcp v2 score with the always-33 engine: one engine, across frontier models. Upgrading? Run faf auto once and your score is back.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/faf-mcp-always33-edition',
		ticker: 'The Always33 Edition, Part III — one score, every IDE',
		title: 'The Always33 Edition, Part III',
		version: 'faf-mcp v4.0.0',
		date: 'September 29, 2026',
		timestamp: '2026-09-29',
		excerpt:
			'One score, every IDE. Unified scoring in Cursor, VS Code, Windsurf and Cline: faf-mcp v4 gives your file the same score as faf-cli. Upgrading from v3? Run faf_auto once and your score is back.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/claude-always33-edition',
		ticker: 'The Always33 Edition, Part II — the same score in Claude',
		title: 'The Always33 Edition, Part II',
		version: 'claude-faf-mcp v7.0.0',
		date: 'September 29, 2026',
		timestamp: '2026-09-29',
		excerpt:
			'New era, new engine. Unified scoring in Claude Code, Desktop and claude.ai: claude-faf-mcp v7 gives your file the same score as faf-cli. Upgrading from v6? Run faf_auto once and your score is back.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/always33-edition',
		ticker: 'The Always33 Edition, Part I — the Always33 engine',
		title: 'The Always33 Edition, Part I',
		version: 'faf-cli v8.0.1',
		date: 'September 29, 2026',
		timestamp: '2026-09-29',
		excerpt:
			'faf-cli v8 authors a new era: the Always33 engine. Same score, everywhere. faf-cli still fills 21 slots, and the 12 enterprise slots stay slotignored. Upgrading from v7? Run faf auto once and your score is back.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/always33',
		ticker: 'The Always33 Suite — one engine, one number',
		title: 'The Always33 Suite',
		date: 'September 29, 2026',
		timestamp: '2026-09-29',
		excerpt:
			"One engine, one number. The same project.faf gets the same score in the CLI, Claude, Cursor, VS Code, Gemini, Grok, Python and at the edge. FAF seeds your project, defining the roots before AI codes a single line.",
		emoji: '🏆',
		category: 'Foundation'
	},
	{
		slug: 'blog/hundred-fifty-thousand',
		title: '150,000 Downloads',
		date: 'September 25, 2026',
		timestamp: '2026-09-25',
		excerpt:
			'Predicted the day before, crossed on the day: forecast ~150,089, counted 150,149 on the hard-floor meter. Plus the one thing the countdown got wrong.',
		emoji: '🏆',
		// Milestone: nothing shipped, so no version clue.
		category: 'Milestone'
	},
	{
		slug: 'blog/countdown-150k',
		title: '150k on September 25',
		version: 'faf.one/downloads',
		date: 'September 24, 2026',
		timestamp: '2026-09-24',
		excerpt:
			'149,405 downloads today, 595 to go at 684 a day. We expect to cross 150,000 on the 25th — posted the day before rather than the day after, so you can check it. The number is a floor, not a headline.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/another-brick',
		title: 'All in all, another Brick in the Wall',
		date: 'September 23, 2026',
		timestamp: '2026-09-23',
		excerpt:
			'A yank does not edit a crate\'s description — ours advertised a claim that was never true for six months. Three more findings from auditing our own published surfaces.',
		emoji: '🧱',
		// Story: a case study, not a release — no version clue.
		category: 'Story'
	},
	{
		slug: 'blog/pack-of-cards',
		title: 'Pack of Cards',
		date: 'September 21, 2026',
		timestamp: '2026-09-21',
		excerpt:
			'Machines find an agent or a server through cards. Five specs, all in public git — read version by version and drawn as one map, after Harry Beck\'s Underground diagram.',
		emoji: '🗺️',
		// Custom = one-off black/white single-word pill (not a permanent category ladder).
		// No version: nothing shipped — this is the map, not a release.
		category: 'Custom',
		label: 'INDUSTRY'
	},
	{
		slug: 'blog/discoverable-edition',
		title: 'The Discoverable Edition',
		date: 'September 16, 2026',
		timestamp: '2026-09-16',
		excerpt:
			'A card nobody can find is not a card. The catalog faf cards writes now names who publishes it, keys every row the way the specs say to, and can be written as the ARD manifest agent search engines read.',
		emoji: '🧭',
		version: 'faf-cli v7.16.1',
		category: 'Release'
	},
	{
		slug: 'blog/fafb-early-access',
		title: 'Context, compiled.',
		date: 'September 16, 2026',
		timestamp: '2026-09-16',
		excerpt:
			'FAFb is FAF compiled: your project\'s 33 facts sealed to a ROM your agent boots. The full Rust version, for teams and monorepos. Invite-only drives are open before 1.0 — free access, one honest hour.',
		emoji: '✪',
		version: 'FAFb 0.9',
		category: 'Launch'
	},
	{
		slug: 'blog/pack-edition',
		title: 'The Pack Edition',
		date: 'September 15, 2026',
		timestamp: '2026-09-15',
		excerpt:
			'Answer a few questions about an agent or MCP server and get every card it needs: the A2A Agent Card, the MCP Server Card, the registry server.json, an AI Catalog and an ARD manifest. Neutral by default.',
		emoji: '🎴',
		version: 'faf-cli v7.15.0',
		category: 'Release'
	},
	{
		slug: 'blog/lineage-edition',
		title: 'The Lineage Edition',
		date: 'September 13, 2026',
		timestamp: '2026-09-13',
		excerpt:
			'One .faf-dna across faf-cli, FAFb and rust-faf-mcp 0.8.0: faf_init births it, faf_auto grows it, faf_dna shows the journey. Building on faf-cli, FAFb is the full Rust version, for teams: help us finish the launch.',
		emoji: '🧬',
		version: 'rust-faf-mcp v0.8.0',
		category: 'Interop'
	},
	{
		slug: 'blog/compose-dont-port',
		title: "Compose, don't port",
		date: 'September 10, 2026',
		timestamp: '2026-09-10',
		excerpt:
			'faf-cli opened the authoring. .FAF Context stopped carrying copies. One score, the same files, and the claims on the box are true.',
		emoji: '✪',
		category: 'Story'
	},
	{
		slug: 'blog/faf-mcp-compose',
		title: 'The Compose Edition',
		version: 'faf-mcp v3.0.0',
		date: 'September 10, 2026',
		timestamp: '2026-09-10',
		excerpt:
			"Compose, don't port: faf-mcp 3.0 runs on faf-cli 7.12 in-process — one scorer, one set of renderers, one injector — and every number, file and claim this package makes is true. Local stdio, 29 tools, Node 22+.",
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/open-renderers-edition',
		title: 'The Open Renderers Edition',
		version: 'faf-cli v7.12.0',
		date: 'September 9, 2026',
		timestamp: '2026-09-09',
		excerpt:
			'faf-cli opens its renderers, injector and faf auto update chain as public exports — consumers compose instead of port — and faf export --agents is idempotent again: one block, every run.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/vs-code-edition',
		title: 'The VS Code Edition',
		version: 'faf-cli v7.11.0',
		date: 'September 7, 2026',
		timestamp: '2026-09-07',
		excerpt:
			"faf-cli's drift check is now a function you import, not a command you scrape. computeDrift() joins the public API next to scoreFafYaml; faf drift --json is the CLI mirror. Plus faf export --llms for an llms.txt view. 1402 tests.",
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/gemini-interop',
		title: 'The Interop Edition',
		version: 'gemini-faf-mcp v2.7.0',
		date: 'September 6, 2026',
		timestamp: '2026-09-06',
		excerpt:
			'faf_agents and faf_gemini now author family-standard AGENTS.md / GEMINI.md — the same shape every FAF tool produces, because they call one authoring tool in faf-python-sdk. New faf_migrate brings an old .faf up to the current format. 13 tools, 245 tests.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/mcp-context-card',
		title: 'mcp-context-card',
		version: 'mcp-context-card v1.0.0',
		date: 'September 5, 2026',
		timestamp: '2026-09-05',
		excerpt:
			"A project's AGENTS.md, cross-session memory, and identity — served to any MCP client, and rendered as one card you can read. Nine tools, dual transport, Server Card + ai-catalog.json discovery. Stable surface at 1.0.0.",
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/table-of-8',
		title: 'The Table-of-8 Edition',
		version: 'rust-faf-mcp v0.7.0',
		date: 'September 2, 2026',
		timestamp: '2026-09-02',
		excerpt:
			"Setup and Sweep confirm AI's side of the bargain. The Table-of-8 is human approved.",
		emoji: '☑',
		category: 'Release'
	},
	{
		slug: 'blog/full-facts-edition',
		title: 'The Full-Facts Edition',
		version: 'faf-cli v7.10.0',
		date: 'September 2, 2026',
		timestamp: '2026-09-02',
		excerpt:
			'faf git grounds every slot in the repo\'s own files — docker-compose services, Makefile targets, the sibling app dirs where the real stack lives. A polyglot repo stops reporting library / JavaScript.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/a2a-partner',
		title: 'FAF is an A2A partner',
		date: 'September 1, 2026',
		timestamp: '2026-09-01',
		excerpt:
			'FAF is on the A2A partners list — checked by Google\'s A2A partnerships lead against the IANA registration and a live Agent Card. Listed alongside Adobe, AWS, Cisco, IBM, Microsoft. Complementary. We don\'t replace the card.',
		emoji: '🤝',
		category: 'Interop'
	},
	{
		slug: 'blog/hundred-thirty-three-thousand',
		title: '133,000 Downloads',
		version: 'faf.one/downloads',
		date: 'August 31, 2026',
		timestamp: '2026-08-31',
		excerpt:
			'The FAF ecosystem crosses 133,000 downloads across npm, PyPI and crates.io. +32,000 in 72 days, same zero marketing budget. They keep coming because it works.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/mk4-truth-edition',
		title: 'The Mk4 Truth Edition',
		version: 'rust-faf-mcp v0.5.0',
		date: 'August 26, 2026',
		timestamp: '2026-08-26',
		excerpt:
			'The score this MCP showed and the real Mk4 kernel score used to be two different numbers. Now they\'re one.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/slash-tokens-fixed-deal',
		title: 'The Fixed Deal Edition',
		version: 'slash-tokens v1.6.5',
		date: 'August 25, 2026',
		timestamp: '2026-08-25',
		excerpt:
			'Solo $20 mailbox, 10% waived. Team $39 for the data. Free forever is bunx — no account.',
		emoji: '⚡',
		category: 'Release',
		theme: 'dark'
	},
	{
		slug: 'blog/no-fluff-edition',
		title: 'The No-Fluff Edition',
		version: 'grok-faf-mcp v1.10.0',
		date: 'August 21, 2026',
		timestamp: '2026-08-21',
		excerpt:
			'No fluff in a project.faf. faf_enhance is gone. RAG default is grok-4.6.',
		emoji: '✪',
		category: 'Grok'
	},
	{
		slug: 'blog/gemini-agent-card',
		title: 'The Agent Card Edition',
		version: 'gemini-faf-mcp v2.6.0',
		date: 'August 20, 2026',
		timestamp: '2026-08-20',
		excerpt:
			'A real agent.fafa passport, MCP Server Card, and AI Catalog entry — gemini-faf-mcp joins the wider agent-discovery ecosystem.',
		emoji: '🪪',
		category: 'Release'
	},
	{
		slug: 'blog/mcp-better-matching-client',
		title: 'Matching client completes MRTR',
		version: 'mcp-better v0.5.0',
		date: 'August 18, 2026',
		timestamp: '2026-08-18',
		excerpt:
			'The peer is two-sided. 0.4.3 proved the server can pause; this cut is the client that resumes. Cargo is the install.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/one-block',
		title: 'One block',
		date: 'August 18, 2026',
		timestamp: '2026-08-18',
		excerpt:
			'We said the A2A extension was the same context as MCP. The wire said otherwise. That is why faf cards exists.',
		emoji: '📽️',
		category: 'Story'
	},
	{
		slug: 'blog/projector-floor',
		title: 'The Projector Floor',
		version: 'claude-faf-mcp v5.22.0',
		date: 'August 18, 2026',
		timestamp: '2026-08-18',
		excerpt:
			'A2A mapper uses faf cards — https://faf.one/context, same fafContextBlock() as MCP. Not raw provenance.',
		emoji: '🔌',
		category: 'Release'
	},
	{
		slug: 'blog/projector-edition',
		title: 'The Projector Edition',
		version: 'faf-cli v7.8.0',
		date: 'August 18, 2026',
		timestamp: '2026-08-18',
		excerpt:
			'faf cards projects .faf + .fafa onto A2A, MCP, registry, and catalog — one context block, every door.',
		emoji: '📽️',
		category: 'Release'
	},
	{
		slug: 'blog/agent-passport',
		title: 'Agent Passport Paper',
		version: 'doi.org/10.5281/zenodo.21951641',
		date: 'August 17, 2026',
		timestamp: '2026-08-17',
		excerpt:
			'Why Agents Need a Passport: .fafa — Portable Identity for the Agentic Era is now on Zenodo. A declarative YAML passport for agent identity, complementary to A2A, MCP, and AGENTS.md.',
		emoji: '🛂',
		category: 'Research'
	},
	{
		slug: 'blog/fafa-speaks-a2a',
		title: 'FAFA speaks A2A',
		date: 'August 17, 2026',
		timestamp: '2026-08-17',
		excerpt:
			'FAFA is a live A2A peer. Agent Card on the apex. JSON-RPC message/send on the door. Complementary — we do not replace the card.',
		emoji: '🔌',
		category: 'Interop'
	},
	{
		slug: 'blog/lazyrag',
		title: 'Lazy RAG is home',
		version: 'lazyrag',
		date: 'August 16, 2026',
		timestamp: '2026-08-16',
		excerpt:
			'The home for Lazy RAG. Built for Grok Collections. Works with any RAG. Latest path built with Grok-Build.',
		emoji: '🏁',
		category: 'Launch'
	},
	{
		slug: 'blog/memory-in-chat',
		title: 'Memory in chat',
		version: 'faf-memory-mcp v0.1.1',
		date: 'August 15, 2026',
		timestamp: '2026-08-15',
		excerpt:
			'etch writes the file so memory survives the process. The Claude plugin is in the FAF marketplace, faf-plugins. Guide: memory.faf.one.',
		emoji: '🏁',
		category: 'Release'
	},
	{
		slug: 'blog/bun-sticky-zig-resync',
		title: 'bun-sticky-zig v1.4.2: Scoring, Verified',
		version: 'bun-sticky-zig v1.4.2',
		date: 'August 14, 2026',
		timestamp: '2026-08-14',
		excerpt: 'Same .faf file scored 100% here, 57% in the real faf-cli engine. Found the drift, resynced the model, consolidated a fractured tier system, fixed a destructive sync bug — verified live, 157/157 tests, 3 platforms.',
		emoji: '⚡',
		category: 'Release',
		theme: 'dark'
	},
	{
		slug: 'blog/compose-edition',
		title: 'The Compose Edition',
		version: 'claude-faf-mcp v5.21.0',
		date: 'August 11, 2026',
		timestamp: '2026-08-11',
		excerpt:
			'Six language Editions, inherited — not reinvented. Pin faf-cli ^7.7.0 and Core faf_auto composes the CLI rail: Dart, Go, C#, JVM, Ruby, Swift. faf_enhance retired.',
		emoji: '🧩',
		category: 'Release'
	},
	{
		slug: 'blog/mcp-better-dual-package',
		title: 'Dual Package Edition',
		version: 'mcp-better v0.4.2',
		date: 'August 8, 2026',
		timestamp: '2026-08-08',
		excerpt:
			'Cargo first · npx now available option. Catch-up since v0.2.0 — same Rust binary either way. Friendly walkthrough + technical details.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/nineteen-hours',
		title: 'Nineteen Hours',
		date: 'August 4, 2026',
		timestamp: '2026-08-04',
		excerpt:
			'19 hours old, already lying about itself — a README claim died in 29 minutes. .faf + a gate fixed the shape; the bar still holds at 26/26.',
		emoji: '⏱️',
		category: 'Story'
	},
	{
		slug: 'blog/swift-edition',
		title: 'The Swift Edition',
		version: 'faf-cli v7.7.0',
		date: 'August 4, 2026',
		timestamp: '2026-08-04',
		excerpt:
			'Content-aware Swift — Package.swift alone ≠ app. Bare packages stay libraries. MCP · Vapor · CLI · app · library.',
		emoji: '🐦',
		category: 'Release'
	},
	{
		slug: 'blog/ruby-edition',
		title: 'The Ruby Edition',
		version: 'faf-cli v7.6.0',
		date: 'August 3, 2026',
		timestamp: '2026-08-03',
		excerpt:
			'Content-aware Ruby — Gemfile alone ≠ Rails. Pure gems stay pure gems. MCP · Rails · Sinatra · CLI · library.',
		emoji: '💎',
		category: 'Release'
	},
	{
		slug: 'blog/jvm-edition',
		title: 'The JVM Edition',
		version: 'faf-cli v7.5.1',
		date: 'August 3, 2026',
		timestamp: '2026-08-03',
		excerpt:
			'Content-aware JVM — pom / gradle alone ≠ type. One brand JVM · bare files ≠ Spring on tech_stack (7.5.1).',
		emoji: '☕',
		category: 'Release'
	},
	{
		slug: 'blog/csharp-edition',
		title: 'The C# Edition',
		version: 'faf-cli v7.4.0',
		date: 'August 2, 2026',
		timestamp: '2026-08-02',
		excerpt:
			'Content-aware C# — .csproj alone ≠ type. ASP.NET Core, Worker, MCP, CLI, or class library. Classlibs stay classlibs.',
		emoji: '💠',
		category: 'Release'
	},
	{
		slug: 'blog/go-edition',
		title: 'The Go Edition',
		version: 'faf-cli v7.3.0',
		date: 'August 1, 2026',
		timestamp: '2026-08-01',
		excerpt:
			'What it is · why it exists · what’s in it for Go devs. go.mod alone ≠ backend — agents get Gin, Cobra, MCP, or library, not a generic service.',
		emoji: '🐹',
		category: 'Release'
	},
	{
		slug: 'blog/dart-knowledge-v2',
		title: 'Dart/Flutter knowledge v2',
		version: 'faf-cli v7.2.1',
		date: 'August 1, 2026',
		timestamp: '2026-08-01',
		excerpt:
			'What it is · why it exists · what’s in it for Dart & Flutter devs. pubspec ≠ Flutter — fresher knowledge map, pure Dart stays Dart. Feedback welcome.',
		emoji: '🎯',
		category: 'Release'
	},
	{
		slug: 'blog/memory-is-vast',
		title: 'Memory is vast',
		version: '.fafm · knowledge + voice',
		date: 'July 31, 2026',
		timestamp: '2026-07-31',
		excerpt:
			'Remember and forget — often at a cost. AI does not erode like we do… or does it? .fafm is double-edged: knowledge and voice. Past, present, future.',
		emoji: '☯',
		// Custom = one-off black/white single-word pill (not a permanent category ladder)
		category: 'Custom',
		label: 'MEMORY'
	},
	{
		slug: 'blog/compactable-memory',
		title: 'Compactable',
		version: 'claude-fafm-sdk v2.0.0',
		date: 'July 31, 2026',
		timestamp: '2026-07-31',
		excerpt:
			'Epoch compact pays tombstone debt; cross-epoch merge refuses — no silent zombies. Archive-first · dual-impl. Blind SuperGrok Expert HEAVY review in-post.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/mcp-better',
		title: 'mcp-better',
		version: 'v0.2.0 · BETTER textbook · 7/28',
		date: 'July 30, 2026',
		timestamp: '2026-07-30',
		excerpt:
			'What 7/28 is, why we built a real textbook server, what BETTER means, who it’s for, what’s next. Rust · rmcp 3 · crates + Registry. First cargo install: deps once.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/forgettable-memory',
		title: 'Forgettable Memory',
		version: 'claude-fafm-sdk v1.5.1',
		date: 'July 29, 2026',
		timestamp: '2026-07-29',
		excerpt:
			'A delete is state. Tombstones travel the CvRDT; forget converges on packet + hosted. Rare lattice work — could have been 2.0; we shipped 1.5. Full arc closed.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/verifiable-provenance',
		title: 'Verifiable Provenance',
		version: 'claude-fafm-sdk v1.4.0',
		date: 'July 27, 2026',
		timestamp: '2026-07-27',
		excerpt:
			'1.3 proved a packet travels intact; 1.4 proves which key sealed it — optional Ed25519 [sign]. CRC + signature separate. Receipt stays zero-crypto.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/provable-receipt',
		title: 'Provable Receipt',
		version: 'claude-fafm-sdk v1.3.0',
		date: 'July 26, 2026',
		timestamp: '2026-07-26',
		excerpt:
			'1.2 made memory sendable; 1.3 makes the proof one command — uvx claude-fafm-sdk receipt. No git clone. Three falsifiers. Don\'t take our word. Run it.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/sendable-memory',
		title: 'Sendable Memory',
		version: 'claude-fafm-sdk v1.2.0',
		date: 'July 25, 2026',
		timestamp: '2026-07-25',
		excerpt:
			'1.1 made souls mergeable; 1.2 makes them sendable — seal a .fafm into a CRC-integrity .fafmp, send the file, merge on arrival. Tier-2 stranger receipt.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/mergeable-memory',
		title: 'Mergeable Memory',
		version: 'claude-fafm-sdk v1.1.1',
		date: 'July 24, 2026',
		timestamp: '2026-07-24',
		excerpt:
			'Two offline souls merge and converge — state-based CvRDT, dual-implementation verified. Grow/update-only. Stranger-runnable receipt on PyPI.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/agents-md-facts',
		title: 'agents-md-facts',
		version: 'v0.1.0',
		date: 'July 23, 2026',
		timestamp: '2026-07-23',
		excerpt:
			"Author a minimal AGENTS.md from your repo's facts. Never guessed. Four commands, MIT, zero runtime deps — npx agents-md-facts.",
		emoji: '☑️',
		category: 'Launch'
	},
	{
		slug: 'blog/memory-edition',
		title: 'The Memory Edition',
		version: 'faf-cli v7.2.0',
		date: 'July 22, 2026',
		timestamp: '2026-07-22',
		excerpt: '.faf is context. .fafm is memory. faf-cli v7.2.0 ships portable agent memory — convert Claude Code memory to soul.fafm, etch, recall — INTEROP with claude-fafm-sdk 1.0. One CLI, both IANA formats.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/authored-not-generated',
		title: 'Authored, Not Generated',
		version: 'faf-cli v7.1.3',
		date: 'July 10, 2026',
		timestamp: '2026-07-10',
		excerpt: "faf export --agents authors a complete, best-in-class AGENTS.md for any repo — detected from your code, non-destructive, never stale. Authored, not generated: the Concise Context format for AI.",
		emoji: '☑️',
		category: 'Release'
	},
	{
		slug: 'blog/three-iana-media-types',
		title: 'Three IANA Media Types',
		date: 'July 6, 2026',
		timestamp: '2026-07-06',
		excerpt: "The trinity is complete: .faf (Context), .fafm (Memory), and .fafa (Agents) are now three IANA-registered media types — official, verifiable, all under one registrant in the IANA registry.",
		emoji: '☑️',
		category: 'Foundation'
	},
	{
		slug: 'blog/aaif-ambassador',
		title: 'AAIF Ambassador',
		date: 'July 4, 2026',
		timestamp: '2026-07-04',
		excerpt: "Now an Ambassador for the Agentic AI Foundation — the Linux Foundation home for the open standards agentic AI is being built on: MCP, goose, AGENTS.md, agentgateway. Helping developers adopt them, starting with AGENTS.md.",
		emoji: '🏛️',
		category: 'Foundation'
	},
	{
		slug: 'blog/faf-context',
		title: '.FAF Context',
		version: 'faf-mcp v2.3.1',
		date: 'July 1, 2026',
		timestamp: '2026-07-01',
		excerpt: "The FAF context server for your editor — Cursor, VS Code, Windsurf, Cline. One .faf in your repo, read by every MCP-compatible IDE. On the GitHub MCP Registry. v2.3.1 grounds on the project you have open.",
		emoji: '🎯',
		category: 'Interop'
	},
	{
		slug: 'blog/same-grade-opposite-flag',
		title: 'Same Grade. Opposite Flag.',
		date: 'June 30, 2026',
		timestamp: '2026-06-30',
		excerpt: "Two skills score a perfect 100/100. One earns the flag, one doesn't. Why the grade isn't the gate — and why a skill test gets weaker as the models get stronger.",
		emoji: '🏁',
		category: 'WJTTC'
	},
	{
		slug: 'blog/git-version',
		title: 'The GIT Version',
		version: 'v7.0.0',
		date: 'June 27, 2026',
		timestamp: '2026-06-27',
		excerpt: "faf-cli v7.0.0 — FAF is to Context what Git is to Versions. Your project.faf is now a git-native artifact you can diff, log, guard with a pre-commit hook, and pull at any ref — score delta and all. Purely additive, safe upgrade.",
		emoji: '🏆',
		category: 'Release'
	},
	{
		slug: 'blog/copilot-edition',
		title: 'The Copilot Edition',
		version: 'faf-cli v6.15.0',
		date: 'June 24, 2026',
		timestamp: '2026-06-24',
		excerpt: "faf-cli v6.15.0 — faf export --copilot emits .github/copilot-instructions.md, the widest-surface Copilot file, straight from your scored .faf. Plus faf git hardened against URL injection, and all five WJTTC tiers.",
		emoji: '🏁',
		category: 'Interop'
	},
	{
		slug: 'blog/heartbeat-edition',
		title: 'The Heartbeat Edition',
		version: 'claude-faf-mcp v5.13.0',
		date: 'June 23, 2026',
		timestamp: '2026-06-23',
		excerpt: "Persistent Project Context with Memory, looped for you. The SessionStart heartbeat now carries the intent the code can't — the goal and 6Ws only you can give or confirm. Plus AAA on Glama.",
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/proof-edition',
		title: 'The Proof Edition',
		version: 'claude-faf-mcp v5.12.0',
		date: 'June 22, 2026',
		timestamp: '2026-06-22',
		excerpt: "faf_bench proves FAF's grounding lift in-session — a cold-vs-.faf benchmark with a mechanical ✪ receipt — and faf_go now bootstraps from a cold repo (init → auto → 6Ws).",
		emoji: '🏁',
		category: 'Release'
	},
	{
		slug: 'blog/loop-edition',
		title: 'The Loop Edition',
		version: 'faf-cli v6.14.0',
		date: 'June 22, 2026',
		timestamp: '2026-06-22',
		excerpt: 'faf-cli v6.14.0 — faf loop drives any repo to 100% or the honest human wall, sourcing every slot it can with provenance, asking only what only you know, never inventing. Three honest terminals: done / needs-human / stuck.',
		emoji: '🏆',
		category: 'Release'
	},
	{
		slug: 'blog/grounded-memory',
		title: 'The Grounded Memory Edition',
		version: 'grok-faf-mcp v1.7.0',
		date: 'June 21, 2026',
		timestamp: '2026-06-21',
		excerpt: 'grok-faf-mcp 1.7.0 — the FRC layer above Grok Collections: faf_gate (promote/hold), faf_section (exact structured retrieval), faf_memory (durable .fafm). Opt-in via USE_FRC; the 12-tool core surface stays unchanged.',
		emoji: '🧡',
		category: 'Release'
	},
	{
		slug: 'blog/hundred-thousand',
		title: '100,000 Downloads',
		version: 'faf.one/downloads',
		date: 'June 20, 2026',
		timestamp: '2026-06-20',
		excerpt: 'The FAF ecosystem crosses 100,000 downloads across npm, PyPI and crates.io. Six figures, zero marketing budget — the format keeps spreading because the format keeps working.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/zeph-edition',
		title: 'The ZEPH Edition',
		version: 'grok-faf-mcp v1.6.0',
		date: 'June 20, 2026',
		timestamp: '2026-06-20',
		excerpt: 'grok-faf-mcp 1.6.0 — the ZEPH fast path for re-grounding. Zig→WASM scoring (~12µs), flag-gated, faf-cli the canonical fallback, parity locked in CI. Same number, just faster.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/grok-core-tier',
		title: 'Grok Core-tier',
		version: 'grok-faf-mcp v1.5.5',
		date: 'June 18, 2026',
		timestamp: '2026-06-18',
		excerpt: 'grok-faf-mcp 1.5.5 — the default tool surface is now the Grok value: re-grounding, RAG, memory. Inherited clutter retired; zero Grok-driven features trimmed.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/claude-dart-edition',
		title: 'The Dart Edition',
		version: 'claude-faf-mcp v5.10.0',
		date: 'June 17, 2026',
		timestamp: '2026-06-17',
		excerpt: 'claude-faf-mcp now reads Dart & Flutter — it knows a Flutter app from a pure-Dart CLI. By composition, not a fork. Zero-Config — one-click .mcpb.',
		emoji: '🏎️',
		category: 'Release'
	},
	{
		slug: 'blog/dart-edition',
		title: "Run It, Don't Grep It",
		date: 'June 16, 2026',
		timestamp: '2026-06-16',
		excerpt: "A Dart/Flutter expert grepped the source for 'Flutter', found none, and called it. He was right about the gap — gemini-faf-mcp 2.5.0 closed it: it now reads your pubspec and writes Dart/Flutter into the .faf.",
		emoji: '🏎️',
		category: 'Story'
	},
	{
		slug: 'blog/ledger-edition',
		title: 'The Ledger Edition',
		version: 'faf-cli v6.11.0',
		date: 'June 14, 2026',
		timestamp: '2026-06-14',
		excerpt: 'faf bench --submit posts your cold-vs-grounded receipt to the public ledger — the context bench goes public, one command.',
		emoji: '🏎️',
		category: 'Release'
	},
	{
		slug: 'blog/countdown-100k',
		title: 'Countdown to 100k',
		version: 'faf.one/downloads',
		date: 'June 12, 2026',
		timestamp: '2026-06-12',
		excerpt: "91,565 downloads. 8,435 to go. The 100k milestone post is already written — and a robot checks every morning whether today's the day. Counts fed, pace derived, nothing typed by hand.",
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/lying-switch-trust-code',
		title: 'The Lying, the Switch and the Trust Code',
		date: 'June 12, 2026',
		timestamp: '2026-06-12',
		excerpt: "72 hours, 5 releases, 4 editions — the story of how software goes from telling the truth to being unable to lie. A disclosure handled with honest credit, a benchmark where the repo grades itself, and two Claude sessions catching each other's blind spots. FAF don't lie. And now it can't.",
		emoji: '✪',
		category: 'Story'
	},
	{
		slug: 'blog/sourced-edition',
		title: 'The Sourced Edition',
		version: 'claude-faf-mcp v5.9.0',
		date: 'June 12, 2026',
		timestamp: '2026-06-12',
		excerpt: "claude-faf-mcp v5.9.0 — composes faf-cli's single-source engines instead of carrying its own copies that drift. faf_go and Turbo-Cat now share one source; the guessing extractor is gone. Sourced, not guessed. 567 tests.",
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/composed-edition',
		title: 'The Composed Edition',
		version: 'faf-cli v6.10.0',
		date: 'June 12, 2026',
		timestamp: '2026-06-12',
		excerpt: 'faf-cli v6.10.x: every FAF MCP composes single-source engines, never reimplements them. Turbo-Cat (~200 formats) and the bench engine join the public API — plus the same-day no-guess patch that proves the doctrine polices itself. 843 tests.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/grounded-edition',
		title: "You're Grounded!",
		version: 'faf-cli v6.9.0',
		date: 'June 12, 2026',
		timestamp: '2026-06-12',
		excerpt: 'faf-cli v6.9.0 — The Grounded Edition. faf bench: your AI without context vs with it, graded by your own .faf (8/15 → 15/15 on our fleet). The 6Ws Interview goes public-API. faf refresh: drift → refresh → re-grounded. 820 tests.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/trust-edition',
		title: 'The Trust Edition',
		version: 'claude-faf-mcp v5.8.0',
		date: 'June 11, 2026',
		timestamp: '2026-06-11',
		excerpt: 'claude-faf-mcp v5.8.0: Claude Code-native context that just works. Every session opens with faf: context ✪ 100% — fresh. Quiet output, typed results, a parity hash any engine can verify. 35 tools, 547 tests.',
		emoji: '✪',
		category: 'Release'
	},
	{
		slug: 'blog/chameleon-edition',
		title: 'The Chameleon Edition',
		version: 'gemini-faf-mcp v2.4.0',
		date: 'June 7, 2026',
		timestamp: '2026-06-07',
		excerpt: 'gemini-faf-mcp v2.4.0: one command, both modes. Auto-selects its transport — stdio locally, Streamable HTTP on Cloud Run. Same binary, 12 tools, zero config. Drops straight into Google Antigravity (stdio or serverUrl). 221 tests.',
		emoji: '🦎',
		category: 'Release'
	},
	{
		slug: 'blog/faf-on-pypi',
		title: 'FAF on PyPI',
		date: 'May 31, 2026',
		timestamp: '2026-05-31',
		excerpt: 'Six packages on PyPI, one IANA-registered family. claude-fafm-sdk and faf-memory-mcp join gemini-faf-mcp, faf-python-sdk, grok-faf-voice, and faf-agent-mcp. Persistent Context (.faf) plus Permanent Memory (.fafm). Two implement Zenodo papers. uvx and go.',
		emoji: '🐍',
		category: 'Launch'
	},
	{
		slug: 'blog/relentless-edition',
		title: 'The Relentless Edition',
		version: 'faf-cli v6.8.0',
		date: 'May 30, 2026',
		timestamp: '2026-05-30',
		excerpt: 'faf-cli v6.8.0: Birth DNA, 6-W extractor, format-finder — restored. Grok interop (faf export --grok), extension App-Type — added. One shared pipeline makes init, auto, git impossible to drift between. 762/762 tests, 🏆 Trophy 100%.',
		emoji: '🏎️',
		category: 'Release'
	},
	{
		slug: 'blog/zero-config-memory',
		title: 'Zero-Config Memory',
		version: 'claude-fafm-sdk v0.3.0',
		date: 'May 23, 2026',
		timestamp: '2026-05-23',
		excerpt: 'claude-fafm-sdk v0.3.0: just push — a namepoint auto-provisions and your .fafm soul goes live, cross-vendor, with no claim page and no key to copy. The whole document round-trips, so ids, types, and priorities survive intact.',
		emoji: '🐘',
		category: 'Release'
	},
	{
		slug: 'blog/permanent-memory',
		title: 'Memory Paper Published on Zenodo',
		version: 'doi.org/10.5281/zenodo.20348942',
		date: 'May 22, 2026',
		timestamp: '2026-05-22',
		excerpt: 'The .fafm Memory paper is on CERN\'s Zenodo. Multi-profile AI agent memory, IANA-registered, CC BY 4.0. The first formal standard for how AI agents remember reliably, portably, and across vendors. Permanent Memory. Instant Recall.',
		emoji: '🏁',
		category: 'Research'
	},
	{
		slug: 'blog/permanent-memory-instant-recall',
		title: 'PM.IR.',
		version: 'Permanent Memory. Instant Recall.',
		date: 'May 22, 2026',
		timestamp: '2026-05-22',
		excerpt:
			'PM.IR. — Permanent Memory. Instant Recall. .fafm portable, cross-vendor AI memory — live. Two profiles: voice + knowledge. memory.faf.one · Zenodo 10.5281/zenodo.20348942.',
		emoji: '🐘',
		category: 'Launch'
	},
	{
		slug: 'blog/html-edition',
		title: 'The HTML Edition',
		version: 'faf-cli v6.7.0',
		date: 'May 17, 2026',
		timestamp: '2026-05-17',
		excerpt: 'We rendered a .faf. The day we saw FAF. faf show renders project.faf → project.html, on-demand, for human and team review. The 4th pillar: FAF defines. MD instructs. AI codes. HTML shows. FAF became a team event — with a Pit Crew.',
		emoji: '🏎️',
		category: 'Release',
		theme: 'dark'
	},
	{
		slug: 'blog/grok-grows-up',
		title: 'Grok Grows Up',
		version: 'grok-faf-mcp v1.3.0',
		date: 'May 14, 2026',
		timestamp: '2026-05-14',
		excerpt: 'grok-faf-mcp v1.3.0 ships as the hallmark online MCP. Identity restored across the stdio path. Comparison framing scrubbed. Server-card enriched. The "3,800% faster" claim — invented, retired — replaced with measured 137 µs/score, methodology disclosed. Four production surfaces live.',
		emoji: '🍊',
		category: 'Grok'
	},
	{
		slug: 'blog/trophy-edition',
		title: 'The Trophy Edition',
		version: 'faf-cli v6.6.0',
		date: 'May 11, 2026',
		timestamp: '2026-05-11',
		excerpt: 'Until now we had 85% as a recommended minimum. It\'s now 100. All or nothing. AI gets its best shot at assisting you. v6.6 adds the 20th app-type (about — owner-attested representation) and flips the recommendation: 🏆 Trophy only.',
		emoji: '🏆',
		category: 'Release'
	},
	{
		slug: 'blog/glass-hood-edition',
		title: 'The Glass-Hood Edition',
		version: 'faf-cli v6.5.1',
		date: 'May 9, 2026',
		timestamp: '2026-05-09',
		excerpt: 'When faf-cli classifies your project, it tells you why. A YAML comment next to type: reveals the evidence — package.json bin, build.zig, pyproject.toml. Read the rationale, agree or disagree. No opaque hood — you can see the engine bay.',
		emoji: '🔍',
		category: 'Release'
	},
	{
		slug: 'blog/the-day-of-the-grid',
		title: 'The Day of the GRID — Package.json got a UI',
		version: 'mcpaas.live/grid',
		date: 'May 4, 2026',
		timestamp: '2026-05-04',
		excerpt: 'May the 4th. The GRID at mcpaas.live/grid generalized today. Point it at any npm package or GitHub repo and the same renderer reads the structure. ?npm=react, ?gh=facebook/react. React showed 11/33 slots filled, 22 empty, 1 warn. We don\'t soften that. We print what we see.',
		emoji: '🌐',
		category: 'Launch'
	},
	{
		slug: 'blog/voice-memory-layer',
		title: 'xAI gave Grok Voice. We gave Grok memory.',
		version: 'grok-faf-voice v0.1.3',
		date: 'April 30, 2026',
		timestamp: '2026-04-30',
		excerpt: 'The Voice Memory Layer (VML) ships today. grok-faf-voice 0.1.3 — the reference SDK on PyPI. Sibling grok-faf-mcp 1.2.2 also lands on npm as FAST⚡️AF Context. .faf for context. .fafm for memory. Two packages, two scopes, one family.',
		emoji: '🎙️',
		category: 'Launch'
	},
	{
		slug: 'blog/sixty-thousand',
		title: '60,000 Downloads',
		version: 'faf.one/downloads',
		date: 'April 30, 2026',
		timestamp: '2026-04-30',
		excerpt: '60,000+ downloads. 16 packages. 27 days from 50k. The Mar → Apr jump alone is +24k — biggest calendar month on the chart. Same zero marketing budget. The format keeps spreading because the format keeps working.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/ghostty-inspired-edition',
		title: 'The Ghostty-Inspired Edition',
		version: 'faf-cli v6.3.0',
		date: 'April 27, 2026',
		timestamp: '2026-04-27',
		excerpt: 'faf-cli v6.3.0 — desktop notifications via OSC 9. Trophy unlocks pop in macOS Notification Center. Long auto scans ping you when ready. Inspired by Ghostty\'s notification model. 10 lines of code, zero new dependencies, one env var to opt out.',
		emoji: '🏆',
		category: 'Release'
	},
	{
		slug: 'blog/radiofaf-token-tax',
		title: 'The Token Tax',
		date: 'April 21, 2026',
		timestamp: '2026-04-21',
		excerpt: 'Grok 4.3 shipped on April 17. We shipped RadioFAF Episode 12 × /slash three days later. Five xAI voices + Nelly the DJ debate /slash while /slash routes every Grok call that made the episode. 95.6% cheaper, 5.5× faster, same quality. First-mover receipts since January 10.',
		emoji: '🎧',
		category: 'Grok',
		theme: 'dark'
	},
	{
		slug: 'blog/slash-tokens-10-1',
		title: 'The 10:1 Edition',
		version: 'slash-tokens v1.4.0',
		date: 'April 19, 2026',
		timestamp: '2026-04-19',
		excerpt: '/slash v1.4.0 — Single-Source-of-Truth: new preflightRoute() matches proxy behavior exactly, PROVIDER_MODELS shared between SDK and proxy, 127 SDK tests. Builds on v1.3.0 Opus 4.7. Saved $477 in a day, took $47. 10:1.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/extension-edition',
		title: 'The Extension Edition',
		version: 'claude-faf-mcp v5.5.0',
		date: 'April 15, 2026',
		timestamp: '2026-04-15',
		excerpt: 'claude-faf-mcp v5.5.0 — One-click install for Claude Desktop. No JSON, no terminal. Desktop Extension (.mcpb). 118 tests, zero failures.',
		emoji: '🔌',
		category: 'Release'
	},
	{
		slug: 'blog/go-rusty-python',
		title: 'The Go Rusty Python + One Sentence Editions',
		version: 'faf-cli v6.2.0',
		date: 'April 14, 2026',
		timestamp: '2026-04-14',
		excerpt: 'v6.1.0 + v6.2.0 back-to-back. Go/Rust/Python detection + faf go reimagined: one sentence in, AI thinks, 6Ws sign-off. 22% → 🏆 100%.',
		emoji: '🦀',
		category: 'Release'
	},
	{
		slug: 'blog/relentless',
		title: 'The Relentless Edition',
		version: 'claude-faf-mcp v5.4.0',
		date: 'April 13, 2026',
		timestamp: '2026-04-13',
		excerpt: 'Type /faf in Claude Desktop. Your project goes to 100%. Relentlessly. FAF defines. MD instructs. AI codes.',
		emoji: '🎼',
		category: 'Release'
	},
	{
		slug: 'blog/nelly-never-forgets',
		title: 'Nelly Never Forgets Edition',
		version: 'claude-faf-mcp v5.3.0',
		date: 'April 10, 2026',
		timestamp: '2026-04-10',
		excerpt: 'claude-faf-mcp v5.3.0 — now on Smithery and Glama, persistent analytics via Upstash Redis, 3 CVEs fixed. The MCP that gives your AI memory now has memory of its own.',
		emoji: '🐘',
		category: 'Release'
	},
	{
		slug: 'blog/slash-tokens-launch',
		title: '/slash — Token Optimization for Context Engineers',
		version: 'slash-tokens v1.0.0',
		date: 'April 8, 2026',
		timestamp: '2026-04-08',
		excerpt: 'One import. Every LLM call optimized. 4.8 KB WASM. Sub-ms. Evaluates, routes, aborts. 90%+ tokens salvaged. From the FAF team.',
		emoji: '⚡',
		category: 'Launch',
		theme: 'dark'
	},
	{
		slug: 'blog/radiofaf-eleven-episodes',
		title: 'RadioFAF: 11 Episodes In',
		date: 'April 6, 2026',
		timestamp: '2026-04-06',
		excerpt: '5 AI voices. 3 providers. 11 episodes. Nelly got the DJ gig. The world\'s first multi-voice AI radio show — powered by Grok voice, Claude text, and Gemini audio.',
		emoji: '🐘',
		category: 'Story',
		theme: 'dark'
	},
	{
		slug: 'blog/faf-voice-v2-cost-breakthrough',
		title: 'FAF-Voice V2.0: 85% Cost Breakthrough',
		date: 'April 5, 2026',
		timestamp: '2026-04-05',
		excerpt: '85% cost reduction through ephemeral token strategy. RadioFAF trailers: $1.48 to $0.23. Zero quality compromise. 105 championship tests validate every optimization.',
		emoji: '🎯',
		category: 'Research'
	},
	{
		slug: 'blog/fifty-thousand',
		title: '50,000 Downloads',
		version: 'faf.one/downloads',
		date: 'April 1, 2026',
		timestamp: '2026-04-01',
		excerpt: '16 packages. 3 registries. 3 languages. One format. The FAF ecosystem crosses 50,000 downloads. No ads. No growth hacks. Just good software finding its people.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/mk4-parity-edition',
		title: 'The Mk4 Parity Edition',
		version: 'faf-python-sdk v1.1.1',
		date: 'March 29, 2026',
		timestamp: '2026-03-29',
		excerpt: 'Same engine, same scores, same truth. Mk4 Championship Scoring in Python — 100% parity with Rust and TypeScript. 396 tests. WJTTC championship suite caught 3 defects CI missed. Enterprise-ready.',
		emoji: '=',
		category: 'Release'
	},
	{
		slug: 'blog/v6-new-era',
		title: 'V6 New Era — The Standard for AI Context',
		version: 'faf-cli v6.0.0',
		date: 'March 28, 2026',
		timestamp: '2026-03-28',
		excerpt: 'Ground-up Bun-native rewrite. 94% smaller. MCP server detection for 10 frameworks. Python/Rust support. Format 3.0. Three letters to AI context.',
		emoji: '🏎️',
		category: 'Launch'
	},
	{
		slug: 'blog/sunset-edition',
		title: 'The Sunset Edition',
		version: 'faf-cli v5.2.5',
		date: 'March 27, 2026',
		timestamp: '2026-03-27',
		excerpt: 'faf-cli v5.2.5 — the final v5 release. 21 slots, 1,232 tests, 53K lines. Thank you, v5. v6 is here — 89% code reduction, WASM kernel, 33 Mk4 slots.',
		emoji: '🌅',
		category: 'Release'
	},
	{
		slug: 'blog/its-official',
		title: "It's Official — FAF is Awesome (x4)",
		date: 'March 22, 2026',
		timestamp: '2026-03-22',
		excerpt: "Like waiting for a London bus — then 4 turn up at once. FAF accepted into awesome-ai-devtools, awesome-mcp-servers, awesome-devops-mcp-servers, and antigravity-awesome-skills.",
		emoji: '🚌',
		category: 'Milestone'
	},
	{
		slug: 'blog/globe-edition',
		title: 'The Globe Edition — Where Your Code Runs',
		version: 'mcpaas.live/globe',
		date: 'March 27, 2026',
		timestamp: '2026-03-27',
		excerpt: 'World-first live 3D edge execution globe. 2.7KB of Zig WASM executing at 300+ Cloudflare locations. 17 cities, 4 continents, real data. Put your city on the map.',
		emoji: '🌍',
		category: 'Engineering',
		theme: 'dark'
	},
	{
		slug: 'blog/wjttc-self-hosting',
		title: 'Championship-Grade Testing You Can Self-Host',
		version: 'wjttc v1.4.0',
		date: 'March 21, 2026',
		timestamp: '2026-03-21',
		excerpt: 'WJTTC v1.4.0 — how I test every FAF app, and how you can too. Self-host locally or in CI/CD. Trophy 🏆 at 100%. Big Orange 🍊 curated by AI — no human gatekeeper.',
		emoji: '🏎️',
		category: 'WJTTC'
	},
	{
		slug: 'blog/kernel-router',
		title: 'The Kernel Router',
		version: 'faf-wasm-core v1.0.0',
		date: 'March 20, 2026',
		timestamp: '2026-03-20',
		excerpt: 'faf-wasm-core v1.0.0 — one FafKernel interface, any WASM engine behind it. The shared kernel that bun-sticky, builder.faf.one, and faf-cli all embed. 322KB, 284μs, zero deps.',
		emoji: '🔌',
		category: 'Launch'
	},
	{
		slug: 'blog/wasm-edition',
		title: 'The WASM Edition',
		version: 'bun-sticky v2.0.0',
		date: 'March 20, 2026',
		timestamp: '2026-03-20',
		excerpt: 'One interface, any kernel. bun-sticky v2.0.0 embeds the Mk4 WASM engine. Data-driven slotignore. 405 tests across 2 packages, 284μs per score.',
		emoji: '🥐',
		category: 'Release'
	},
	{
		slug: 'blog/fafb-edition',
		title: 'The FAFb Edition',
		version: 'faf-cli v5.2.0',
		date: 'March 19, 2026',
		timestamp: '2026-03-19',
		excerpt: 'faf compile turns your .faf into a sealed binary. Mk4 slot renames, tri-sync topic files, 684→164 line README. Solo dev to Fortune 500.',
		emoji: '📦',
		category: 'Release'
	},
	{
		slug: 'blog/compiler-is-the-spec',
		title: 'The Compiler is the Spec',
		date: 'March 19, 2026',
		timestamp: '2026-03-19',
		excerpt: '322KB of WASM. No server. No API calls. The same Rust compiler runs in your browser, at the edge, in Node, in Bun. One source of truth. faf-wasm-sdk v2.0.0.',
		emoji: '🔧',
		category: 'Foundation'
	},
	{
		slug: 'blog/fafb-definitive-edition',
		title: 'FAFb The Definitive Edition',
		date: 'March 19, 2026',
		timestamp: '2026-03-19',
		excerpt: 'The definitive binary format for AI context. String table, chunk classification, enterprise scale. IFF architecture meets the AI era. faf-rust-sdk v2.0.0 — 313 tests across both SDKs.',
		emoji: '🦀',
		category: 'Milestone'
	},
	{
		slug: 'blog/bun-compiled-binaries',
		title: 'Compiled Binaries Edition',
		version: 'faf-cli v5.0.6',
		date: 'March 14, 2026',
		timestamp: '2026-03-14',
		excerpt: 'faf-cli now ships as standalone binaries. macOS, Linux, Windows. Zero runtime dependencies. One download, it works. Same pattern as Claude Code. 1,143/1,143 tests.',
		emoji: '📦',
		category: 'Milestone'
	},
	{
		slug: 'blog/bun-sticky-bunx-edition',
		title: 'Bunx Edition',
		version: 'bun-sticky v1.1.0',
		date: 'March 13, 2026',
		timestamp: '2026-03-13',
		excerpt: 'bun-sticky v1.1.0 — Bun-native FAF scorer. 1,100+ organic downloads, zero marketing. Two packages, two languages: TypeScript + Zig. Bun runs TS. Bun is built on Zig. We built both.',
		emoji: '🥐',
		category: 'Release'
	},
	{
		slug: 'blog/best-context-under-the-bun',
		title: 'Best Context Under the Bun',
		version: 'faf-cli v5.0.6',
		date: 'March 13, 2026',
		timestamp: '2026-03-13',
		excerpt: 'bunx faf-cli auto — 0% to 100% AI context in 0.5s. Same toolchain Claude Code ships on. Zero code changes. 35 Bun compatibility tests. 1,143/1,143 tests passing.',
		emoji: '🥐',
		category: 'Release'
	},
	{
		slug: 'blog/faf-auto-edition',
		title: 'The faf auto Edition',
		version: 'faf-cli v5.0.5',
		date: 'March 12, 2026',
		timestamp: '2026-03-12',
		excerpt: 'One command. Zero to 100%. faf auto now pulls your project name, goal, and version from manifest files automatically. No questions, no prompts, no manual entry. 1,108/1,108 tests.',
		emoji: '⚡',
		category: 'Release'
	},
	{
		slug: 'blog/claude-md-not-a-foundation',
		title: 'Your CLAUDE.md Is Not a Foundation',
		date: 'March 12, 2026',
		timestamp: '2026-03-12',
		excerpt: 'It\'s an instruction manual. And that\'s fine — but it\'s not enough. You can\'t score prose. You can\'t sync it in 10ms. You can\'t validate its structure. MD explains. FAF defines. AI consumes.',
		emoji: '🏗️',
		category: 'Foundation'
	},
	{
		slug: 'blog/mk4-engine',
		title: 'The Mk4 Championship Engine',
		date: 'March 12, 2026',
		timestamp: '2026-03-12',
		excerpt: 'One Rust scoring engine for all four frontiers. 33-slot Enterprise DNA, placeholder rejection, slotignored math. Claude, Gemini, OpenAI, and Grok score the same file the same way. 596/596 tests.',
		emoji: '🧬',
		category: 'Launch'
	},
	{
		slug: 'blog/gemini-mcp-server',
		title: 'The MCP Server Edition',
		version: 'gemini-faf-mcp v2.1.1',
		date: 'March 8, 2026',
		timestamp: '2026-03-08',
		excerpt: 'gemini-faf-mcp v2.1.1: 12 MCP tools with faf_auto stack detection. Scans your project, detects your stack, generates a .faf. 183 tests. Python 3.10+.',
		emoji: '🔷',
		category: 'Release'
	},
	{
		slug: 'blog/rmcp-edition',
		title: 'The rmcp Edition',
		version: 'rust-faf-mcp v0.2.0',
		date: 'March 7, 2026',
		timestamp: '2026-03-07',
		excerpt: 'rust-faf-mcp v0.2.0: Migrates to rmcp SDK — main.rs drops from 253 lines to 20. Three new tools: compress, discover, tokens. 91 tests across 5 files. One binary, zero config.',
		emoji: '🦀',
		category: 'Release'
	},
	{
		slug: 'blog/interop-mcp',
		title: 'The Interop MCP for Context',
		version: 'faf-mcp v2.0.0',
		date: 'March 7, 2026',
		timestamp: '2026-03-07',
		excerpt: 'faf-mcp v2.0.0: Define once in .faf, sync to .cursorrules, AGENTS.md, GEMINI.md, and CLAUDE.md. 5 new interop tools, 7 bundled parsers, 61 tools, 309 tests. The dedicated MCP for Cursor, Windsurf, Cline, and VS Code.',
		emoji: '🔄',
		category: 'Release'
	},
	{
		slug: 'blog/gemini-hardened',
		title: 'The Hardened Edition',
		version: 'gemini-faf-mcp v1.1.0',
		date: 'March 7, 2026',
		timestamp: '2026-03-07',
		excerpt: 'gemini-faf-mcp v1.1.0 — input validation, YAML round-trip safety, 57/57 tests. 3k+ PyPI downloads earned a quality pass.',
		emoji: '🔒',
		category: 'Release'
	},
	{
		slug: 'blog/axum-edition',
		title: 'The Axum Edition',
		version: 'faf-rust-sdk v1.3.0',
		date: 'March 7, 2026',
		timestamp: '2026-03-07',
		excerpt: 'One line to inject FAF project context into any Axum server. Feature-gated, parse once, inject everywhere. ~240 lines because the foundation is solid.',
		emoji: '🦀',
		category: 'Release'
	},
	{
		slug: 'blog/in-rust-we-trust',
		title: 'In Rust We Trust — FAF Goes All-In',
		version: 'faf (crate)',
		date: 'March 7, 2026',
		timestamp: '2026-03-07',
		excerpt: '5 crates, 240 tests, Axum middleware, FAFb binary, Radio Protocol. FAF goes all-in on Rust. One install: cargo add faf.',
		emoji: '🦀',
		category: 'Launch'
	},
	{
		slug: 'blog/mcpaas-crates-io',
		title: 'MCPaaS Hits crates.io',
		version: 'mcpaas v0.1.0',
		date: 'March 4, 2026',
		timestamp: '2026-03-04',
		excerpt: 'mcpaas is on crates.io — a Rust SDK for persistent AI context. Broadcast once, every AI receives. 46 tests, 3-tier WJTTC championship-grade coverage. Zero drift.',
		emoji: '📡',
		category: 'Launch'
	},
	{
		slug: 'blog/nelly-edition',
		title: 'The Nelly Edition',
		version: 'claude-faf-mcp v5.1.0',
		date: 'March 4, 2026',
		timestamp: '2026-03-04',
		excerpt: 'claude-faf-mcp v5.0 + v5.1: 33 annotated MCP tools. Tool #33 faf_tri_sync — Nelly makes your AI remember across sessions. Answer 3 questions (the 3Ws) and your AI stops guessing.',
		emoji: '🐘',
		category: 'Release'
	},
	{
		slug: 'blog/big-orange-edition',
		title: 'The Big Orange Edition',
		version: 'grok-faf-mcp v1.1.1',
		date: 'March 4, 2026',
		timestamp: '2026-03-04',
		excerpt: 'grok-faf-mcp v1.1.1: 21 MCP tools (was showing 17), fresh landing page, MCP SDK 1.27, 65% smaller tarball. The first MCP server for Grok gets its first real refresh.',
		emoji: '🍊',
		category: 'Grok'
	},
	{
		slug: 'blog/pro-launch',
		title: 'Loyal Builders Show Steel',
		date: 'March 2, 2026',
		timestamp: '2026-03-02',
		excerpt: 'FAF Pro is live. Persistent session memory (ROM + RAM) across every AI session. Steel blue means business. Early-adopter pricing from a dime a day.',
		emoji: '⚡',
		category: 'Launch'
	},
	{
		slug: 'blog/ram-edition',
		title: 'The RAM Edition',
		version: 'faf-cli v5.0.0',
		date: 'March 1, 2026',
		timestamp: '2026-03-01',
		excerpt: 'Bi-sync is core. Tri-sync adds more. What does it add? It adds RAM — auto-syncing with Claude\'s MEMORY.md. Pro Gate, 6Ws reorder, 1,100 tests. For builders, serious coders, and app-makers.',
		emoji: '🧠',
		category: 'Release'
	},
	{
		slug: 'blog/the-3ws',
		title: 'The 3Ws',
		date: 'March 1, 2026',
		timestamp: '2026-03-01',
		excerpt: 'The App Builders Edition. WHO, WHAT, WHY — 3 questions that teach anyone to describe an app idea. 10 real examples. One funnel from idea to project.faf.',
		emoji: '3️⃣',
		category: 'Engineering'
	},
	{
		slug: 'blog/recovered-in-translation',
		title: 'Recovered in Translation',
		date: 'February 28, 2026',
		timestamp: '2026-02-28',
		excerpt: 'ETH Zurich\'s second paper confirms it: semantic drift and context loss corrupt everything they touch. Benchmarks. AI context. Two diagnoses, one prescription. FAF defines. AI interprets.',
		emoji: '📄',
		category: 'Research',
		theme: 'academic'
	},
	{
		slug: 'blog/thirty-thousand',
		title: '30,000 Downloads',
		version: 'faf.one/downloads',
		date: 'February 27, 2026',
		timestamp: '2026-02-27',
		excerpt: '9 npm packages. 3 registries. Zero marketing budget. From 20k to 30k in 2026. The FAF ecosystem crosses 30,000 downloads.',
		emoji: '📈',
		category: 'Milestone'
	},
	{
		slug: 'blog/mcp-interop-edition',
		title: 'MCP Interop Edition',
		version: 'claude-faf-mcp v4.5.0',
		date: 'February 27, 2026',
		timestamp: '2026-02-27',
		excerpt: 'claude-faf-mcp v4.5.0: 61 MCP tools. Define once in project.faf, generate CLAUDE.md, AGENTS.md, .cursorrules, and GEMINI.md. 5 new tools, 7 bundled parsers, 351 tests. Zero CLI dependency.',
		emoji: '🔗',
		category: 'Release'
	},
	{
		slug: 'blog/beyond-the-bloat',
		title: 'Beyond the Bloat',
		date: 'February 24, 2026',
		timestamp: '2026-02-24',
		excerpt: 'ArXiv proves prose context files hurt AI performance (-3%, +20% cost). FAF provides the structured fix. Two complementary papers, one roadmap. FAF defines. AI interprets.',
		emoji: '📄',
		category: 'Research'
	},
	{
		slug: 'blog/agents-md-edition',
		title: 'The AGENTS.md Edition',
		version: 'faf-cli v4.5.0',
		date: 'February 24, 2026',
		timestamp: '2026-02-24',
		excerpt: 'One project.faf, every format. Full AGENTS.md and .cursorrules interop. Define once, sync everywhere with faf bi-sync --all. 87 new championship tests. 3 cross-platform bugs caught before you ever would.',
		emoji: '🔗',
		category: 'Interop'
	},
	{
		slug: 'blog/why-agents-md-needs-foundation',
		title: 'Why AGENTS.md Needs a Foundation Layer',
		date: 'February 23, 2026',
		timestamp: '2026-02-23',
		excerpt: '.faf defines. .md instructs. AI interprets. Three layers, three jobs, no overlap. The debate isn\'t which prose format wins — it\'s what defines the project underneath.',
		emoji: '🏗️',
		category: 'Foundation'
	},
	{
		slug: 'blog/enhanced-git-support',
		title: 'Enhanced Git Support Edition',
		version: 'faf-cli v4.4.4',
		date: 'February 18, 2026',
		timestamp: '2026-02-18',
		excerpt: 'Complete rewrite of faf git output. Accurate language detection across 17 languages. Compact, PR-ready .faf files (~35 lines vs 130). The version that scored a Hundred Famous Repos.',
		emoji: '🎯',
		category: 'Release'
	},
	{
		slug: 'blog/readme-evolution',
		title: '"README evolution for AI era" -- we finally realized what Gemini meant!',
		version: 'claude-faf-mcp v4.1.0',
		date: 'February 9, 2026',
		timestamp: '2026-02-09',
		excerpt: 'Two new features make AI-readiness instant: 6Ws Builder integration and automatic README extraction. Zero manual work required.',
		emoji: '🚀',
		category: 'Release'
	},
	{
		slug: 'blog/context-quality',
		title: 'Context Quality Edition',
		version: 'faf-cli v4.2.2',
		date: 'February 8, 2026',
		timestamp: '2026-02-08',
		excerpt: 'Slot-ignore mechanism fully documented. Like .gitignore for files, slot-ignore for context slots. The perfect way to handle app types. Score improvement: 74% → 100%.',
		emoji: '🎯',
		category: 'Release'
	},
	{
		slug: 'blog/voice-api-edition',
		title: 'Voice API Edition: Save Our Souls 👻',
		version: 'grok-faf-voice v4.2.0',
		date: 'February 3, 2026',
		timestamp: '2026-02-03',
		excerpt: 'The answer is 4.2.0 = 42. Eternal voice memory for xAI Grok. One command fixes voice drift forever. 91% token reclaim. Zero re-explaining. For Elon Musk and the Grok team.',
		emoji: '👻',
		category: 'Grok'
	},
	{
		slug: 'blog/boris-flow',
		title: 'BORIS-FLOW: How One Engineer\'s Claude Code Setup Became a Testing Standard',
		date: 'February 3, 2026',
		timestamp: '2026-02-03',
		excerpt: '12 integration tests modeled on Boris Cherny\'s Claude Code workflow. Updated Feb 3: Now integrated with WJTTC certification workflow and faf-cli docs. When to run, how to validate, pre-certification best practices.',
		emoji: '🏎️',
		category: 'Engineering'
	},
	{
		slug: 'blog/wjttc-taf-aware',
		title: 'WJTTC TAF-Aware Edition: Tier 9 Receipt Validation',
		version: 'wjttc v1.2.0',
		date: 'February 3, 2026',
		timestamp: '2026-02-03',
		excerpt: 'WJTTC v1.2.0 adds Tier 9: TAF Receipt Validation. Three checks validate .taf files. Receipts aren\'t scored - they\'re proof. 52 tests across 9 tiers.',
		emoji: '🏎️',
		category: 'WJTTC'
	},
	{
		slug: 'blog/wjttc-faf-aware',
		title: 'WJTTC Goes FAF-Aware: Testing the Tester',
		version: 'wjttc v1.1.0',
		date: 'February 2, 2026',
		timestamp: '2026-02-02',
		excerpt: 'The McLaren standard gets smarter. WJTTC now validates project.faf during MCP certification. Tested itself. Earned 100% 🏆. Enterprise capabilities on the FAF Foundation.',
		emoji: '🍊',
		category: 'WJTTC'
	},
	{
		slug: 'blog/antigravity-edition',
		title: 'AntiGravity Edition: One project.faf, Every AI, Zero Drift',
		version: 'faf-cli v4.0.0',
		date: 'January 25, 2026',
		timestamp: '2026-01-25',
		excerpt: 'Part 2 of the Gemini story. FAF v4.0 adds full Gemini CLI and Antigravity IDE support. One source of truth. Three ecosystems. Zero context drift.',
		emoji: '🚀',
		category: 'Interop'
	},
	{
		slug: 'blog/v4-launch',
		title: 'FAF v4.0: The Format That Became a Standard',
		version: 'faf-cli v4.0.0',
		date: 'January 24, 2026',
		timestamp: '2026-01-24',
		excerpt: 'Foundation Layer release. IANA registered, Anthropic merged, 21,000+ downloads. Grok: "Game-changer for eternal AI context" (9.5/10). The tool became the standard.',
		emoji: '🏛️',
		category: 'Release'
	},
	{
		slug: 'blog/daaft',
		title: 'The DAAFT Approach to Context',
		date: 'January 24, 2026',
		timestamp: '2026-01-24',
		excerpt: 'Why your AI assistant forgets you every morning. 91% of tokens wasted on rediscovery. The DAAFT cycle: Discover, Assume, Ask, Forget, Time+Tokens LOST.',
		emoji: '🔄',
		category: 'Foundation'
	},
	{
		slug: 'blog/grok-voice-case-study',
		title: 'How MCPaaS Gave Grok Eternal Voice Memory',
		date: 'January 20, 2026',
		timestamp: '2026-01-20',
		excerpt: 'Case study: Building FAF-Voice with xAI Grok. Browser-to-AI voice with zero drift, zero re-explain. MCPaaS delivered persistent context across every session.',
		emoji: '🎙️',
		category: 'Story'
	},
	{
		slug: 'blog/mcpaas-launch',
		title: 'MCPaaS: The Endpoint for Context',
		version: 'mcpaas',
		date: 'January 20, 2026',
		timestamp: '2026-01-20',
		excerpt: 'Serverless AI context delivery. One endpoint. Any AI. Eternal memory. Built on Cloudflare Workers with a 2.7KB Zig-WASM engine at 300+ global edge locations.',
		emoji: '🌐',
		category: 'Launch'
	},
	{
		slug: 'blog/context-intelligence',
		title: 'Context Intelligence Edition',
		version: 'faf-cli v3.4.8',
		date: 'January 18, 2026',
		timestamp: '2026-01-18',
		excerpt: 'Bi-sync got smart. Now detects custom CLAUDE.md content and preserves it - tables, code blocks, custom sections stay intact.',
		emoji: '🧠',
		category: 'Release'
	},
	{
		slug: 'blog/grok-faf-mcp',
		title: 'grok-faf-mcp: First MCP for Grok',
		version: 'grok-faf-mcp v1.0.2',
		date: 'January 15, 2026',
		timestamp: '2026-01-15',
		excerpt: 'First MCP for xAI Grok. URL-accessible. FAST AF Edition. Dedicated to @elonmusk and the #1 model on Earth.',
		emoji: '🍊',
		category: 'Launch'
	},
	{
		slug: 'blog/zenodo-paper',
		title: 'FAF Whitepaper Published on CERN/Zenodo',
		version: 'doi.org/10.5281/zenodo.18251362',
		date: 'January 14, 2026',
		timestamp: '2026-01-14',
		excerpt: 'Peer-citable academic paper published on CERN\'s Zenodo. DOI: 10.5281/zenodo.18251362. Repository used by NASA, NIH, and major universities.',
		emoji: '📄',
		category: 'Research'
	},
	{
		slug: 'blog/faf-hits-20k',
		title: 'FAF Hits 20,000 Downloads',
		version: 'faf.one/downloads',
		date: 'January 14, 2026',
		timestamp: '2026-01-14',
		excerpt: '20,342 verified npm downloads across faf-cli, claude-faf-mcp, faf-mcp, and grok-faf-mcp. Real adoption, verified numbers.',
		emoji: '📈',
		category: 'Milestone'
	},
	{
		slug: 'blog/google-gemini-edition',
		title: 'Google Gemini Edition: One .faf File, Every AI Platform',
		version: 'faf-cli v3.4.7',
		date: 'January 13, 2026',
		timestamp: '2026-01-13',
		excerpt: 'Full interoperability with the Google Gemini ecosystem. Import from GEMINI.md, export to Conductor format, sync with Antigravity IDE. Universal AI context portability.',
		emoji: '🔷',
		category: 'Interop'
	},
	{
		slug: 'blog/42-42',
		title: '42|42',
		date: 'December 31, 2025',
		timestamp: '2025-12-31',
		excerpt: '30 years in the mind. 84 days to MIME-Standard. YAML took 22 years. JSON took 7. FAF took 84 days. The origin story of an IANA-registered standard.',
		emoji: '🏆',
		category: 'Story'
	},
	{
		slug: 'blog/grok-skeptic-to-evangelist',
		title: 'I Showed Grok My .faf Format. It Went From Skeptic to Evangelist in One Session.',
		date: 'December 30, 2025',
		timestamp: '2025-12-30',
		excerpt: 'Uploaded a 40-line .faf file to Grok. Built a production GitHub code reviewer in one session. Zero re-explaining. Zero drift. Grok\'s words: "It felt like working with a partner who\'d been on the project for months."',
		emoji: '🍊',
		category: 'Story'
	},
	{
		slug: 'blog/december-2025-ecosystem',
		title: 'We Bet on the Right Stack',
		date: 'December 28, 2025',
		timestamp: '2025-12-28',
		excerpt: 'Three major announcements in December 2025: Anthropic acquires Bun, MCP joins Linux Foundation, Google launches MCP servers. FAF was already positioned in each one.',
		emoji: '🎯',
		category: 'Interop'
	},
	{
		slug: 'blog/v3-3-0-plugin-launch',
		title: 'FAF CLI v3.3.0: Claude Code Plugin Support',
		version: 'faf-cli v3.3.0',
		date: 'December 28, 2025',
		timestamp: '2025-12-28',
		excerpt: 'Full Claude Code plugin support, SSH bug workaround, and automatic discovery in the 8,500+ plugin registry. 20k+ ecosystem downloads.',
		emoji: '🔌',
		category: 'Release'
	},
	{
		slug: 'blog/bun-sticky-zig-launch',
		title: 'bun-sticky-zig: Native FAF Scoring in Bun\'s Language',
		version: 'bun-sticky-zig v1.0.0',
		date: 'December 23, 2025',
		timestamp: '2025-12-23',
		excerpt: '77KB binary. Zero runtime dependencies. Pure Zig. FAF scoring built in Bun\'s own language with 136 championship-grade tests.',
		emoji: '⚡',
		category: 'Release',
		theme: 'dark'
	},
	{
		slug: 'blog/bun-sticky-launch',
		title: 'bun-sticky: Zero-Dependency FAF Scoring for Bun',
		version: 'bun-sticky-faf v1.0.0',
		date: 'December 22, 2025',
		timestamp: '2025-12-22',
		excerpt: 'Fastest bun under the sum. bun-sticky-faf: Bun-native FAF scoring CLI with zero dependencies, pure Bun APIs, and 333 championship-grade tests.',
		emoji: '🥐',
		category: 'Release'
	},
	{
		slug: 'blog/what-if-software-was-good',
		title: 'What If Software Was Good?',
		date: 'November 25, 2025',
		timestamp: '2025-11-25',
		excerpt: 'Imagine how the world would run if software was good. Not better. Not acceptable. Good. Software that gets better every time you touch it. Gold code delivers.',
		emoji: '🏆',
		category: 'Foundation'
	},
	{
		slug: 'blog/project-faf-first',
		title: 'The Moment .faf Came First',
		date: 'November 24, 2025',
		timestamp: '2025-11-24',
		excerpt: 'Claude Code read project.faf before CLAUDE.md. The format designed for AI context is being recognized as authoritative. The hierarchy works. The AI listened.',
		emoji: '🏁',
		category: 'Foundation'
	},
	{
		slug: 'blog/python-sdk-launch',
		title: 'The Tale of Two Crowns and a Snake',
		version: 'faf-python-sdk v1.0.0',
		date: 'November 21, 2025',
		timestamp: '2025-11-21',
		excerpt: 'FAF Python SDK launches on PyPI. Single developer. Two crowns. One snake. Then Grok showed up. Tomorrow: Rust.',
		emoji: '🐍',
		category: 'Press Release'
	},
	{
		slug: 'blog/xai-native-embedding',
		title: 'xAI Commits to Native .FAF Integration for Grok',
		date: 'November 20, 2025',
		timestamp: '2025-11-20',
		excerpt: 'xAI publicly commits to native .FAF embedding in Grok for worldwide deployment. The third major adoption after IANA registration and Anthropic MCP merger.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/grok-faf-mcp-launch-grok-version',
		title: 'Grok-Exclusive MCP Server Launched in Less Than 24 Hours',
		date: 'November 18, 2025',
		timestamp: '2025-11-18',
		excerpt: 'Written by Grok: How grok-faf-mcp went from idea to live production in under 24 hours, with love, Big Orange, and a permanent checkbox request.',
		emoji: '✨',
		category: 'Grok'
	},
	{
		slug: 'blog/grok-faf-mcp-launch',
		title: 'grok-faf-mcp v1.0.0 - First MCP Server for Grok',
		version: 'grok-faf-mcp v1.0.0',
		date: 'November 18, 2025',
		timestamp: '2025-11-18',
		excerpt: 'First MCP server built specifically for Grok/xAI with URL-based access. Zero installation required. 17 MCP tools available instantly at grok-faf-mcp.vercel.app.',
		emoji: '🍊',
		category: 'Release'
	},
	{
		slug: 'blog/the-missing-format',
		title: 'The Missing Format',
		date: 'November 14, 2025',
		timestamp: '2025-11-14',
		excerpt: 'How .faf provides persistent context for Anthropic\'s agent architecture. Skills, Projects, MCP, and Subagents create sophisticated workflows—one element creates an opportunity: standardized persistent project context.',
		emoji: '🏗️',
		category: 'Research'
	},
	{
		slug: 'blog/mcp-v3-standalone',
		title: 'claude-faf-mcp v3.0.4 - 100% Standalone Achievement',
		version: 'claude-faf-mcp v3.0.4',
		date: 'November 6, 2025',
		timestamp: '2025-11-06',
		excerpt: 'Zero CLI dependencies across all 50 MCP tools, delivering 16.2x performance improvement with championship-grade engineering.',
		emoji: '🏎️',
		category: 'Press Release'
	},
	{
		slug: 'blog/iana-registration',
		title: '.faf Officially Registered by IANA as application/vnd.faf+yaml',
		date: 'October 30, 2025',
		timestamp: '2025-10-30',
		excerpt: 'IANA (Internet Assigned Numbers Authority) officially registers .faf as application/vnd.faf+yaml - the first AI context format with official media type designation alongside PDF, JSON, and XML.',
		emoji: '🏛️',
		category: 'Press Release'
	},
	{
		slug: 'blog/faf-hits-10k',
		title: '.FAF: 10,500+ downloads: 5,800 CLI: 4,700 MCP - Persistent project context is Real',
		version: 'faf.one/downloads',
		date: 'October 29, 2025',
		timestamp: '2025-10-29',
		excerpt: 'From desktop frustration to Anthropic approval - .FAF reaches 10,500+ downloads (5,800 CLI + 4,700 MCP) as the Foundational AI context format gains ecosystem traction.',
		emoji: '🏆',
		category: 'Milestone'
	},
	{
		slug: 'blog/chrome-extension-launch',
		title: 'FAF Chrome Extension: Instant AI Context',
		version: 'faf-chrome-extension',
		date: 'October 23, 2025',
		timestamp: '2025-10-23',
		excerpt: "One-click AI-readiness analysis for any dev environment. Download .txt reports instantly to your Downloads folder. Google-approved, privacy-first, works with any AI tool. Nine downloads at launch—but top-notch when you need it.",
		emoji: '⚡',
		category: 'Launch'
	},
	{
		slug: 'blog/mcp-registry-launch',
		title: 'claude-faf-mcp Published to Official MCP Registry',
		version: 'claude-faf-mcp v2.6.1',
		date: 'October 16, 2025',
		timestamp: '2025-10-16',
		excerpt: 'Project DNA ✨ for AI-Context, On-Demand - Now in the official MCP Registry with 33+ tools for universal AI context across Claude Desktop, Claude Code, VS Code, and ANY terminal/CLI.',
		emoji: '🏪',
		category: 'Launch'
	},
	{
		slug: 'blog/v3-launch',
		title: 'AI CLI/MCP About to Hit 10k Goes OPEN-SOURCE',
		version: 'faf-cli v3.0.0',
		date: 'October 9, 2025',
		timestamp: '2025-10-09',
		excerpt: 'FAF CLI v3.0.0 Championship Edition launches with TURBO-CAT discovery, C-Mirror sync, and universal AI compatibility. MIT licensed, free forever.',
		emoji: '🏁',
		category: 'Launch'
	},
	{
		slug: 'blog/when-claude-forgot-faf',
		title: 'When Claude Forgot FAF',
		date: 'October 5, 2025',
		timestamp: '2025-10-05',
		excerpt: 'The context quality crisis that led to Birth DNA and why generic names fail AI.',
		emoji: '🧬',
		category: 'Story'
	},
	{
		slug: '68-minutes',
		title: '68 Minutes: B&W to Technicolor',
		date: 'October 1, 2025',
		timestamp: '2025-10-01',
		excerpt: 'B&W-to-color TVs took ~20 years. We transformed our CLI in 68 minutes.',
		emoji: '📺🌈',
		category: 'Story'
	},
	{
		slug: 'press-release',
		title: '.faf - The JPEG for AI',
		date: 'September 24, 2025',
		timestamp: '2025-09-24',
		excerpt: 'Foundational AI-context Format - Universal, shareable AI context for any AI, human or team.',
		emoji: '📢',
		category: 'Press Release'
	}
];

// Homepage ticker: the newest posts that announce something. The Weekly Summary is left out
// (its releases appear on their own). Milestone / Foundation / Research / Press Release posts
// show only while they are newer than the latest release.
const OCCASIONAL = new Set(['Milestone', 'Foundation', 'Research', 'Press Release']);
const RELEASES = new Set(['Release', 'Launch', 'Interop', 'Grok']);

export function tickerPosts(count = 10) {
	const firstRelease = posts.findIndex((p) => RELEASES.has(p.category));
	return posts
		.filter((p) => !p.slug.startsWith('blog/shipped-this-week'))
		.filter((p) => !OCCASIONAL.has(p.category) || posts.indexOf(p) < firstRelease)
		.slice(0, count)
		.map((p) => ({
			href: `/${p.slug}`,
			tag: p.version ?? p.category,
			text: p.ticker ?? p.title
		}));
}
