# ShadyCut organic growth, SEO and GEO content strategy

Status: first batch of nine evergreen pages (six original plus three added after owner review). Research and facts last reviewed **November 30, 2026**.
Scope: website repository only. No Studio, engine, backend or Admin changes.

## 1. Positioning guardrails

ShadyCut is built around three creator benefits: **save time**, **discover content ideas**, **create better content**.
Existing website truth that every page must respect (see `AGENTS.md`, FAQ, How It Works, case studies):

- ShadyCut is in **private beta**. Applications are manually reviewed.
- It works on **long recordings**. Streamer speech is the story spine; gameplay, game context and other signals are evidence.
- The output is an **editable first cut** (a proposed edit) delivered as an **XML timeline for Adobe Premiere Pro**. It is not a rendered, upload-ready video.
- It does **not** currently generate transitions, effects, music, captions, Shorts, or multi-format outputs, and it has **no direct Twitch/Kick/YouTube integration**. Those are never described as available.
- Game support tiers (Games page, Nov 2026): Arena Breakout = Supported; ARC Raiders, Rust (Mobile) = Partially supported; Genshin Impact = Experimental. Outlast and Arena Breakout Infinite profile work is described only in the October 16, 2026 update.
- No pricing, no time-saving percentages, no customer numbers, no testimonials beyond what the site already publishes.

## 2. Competitor and market research (reviewed Nov 30, 2026)

Sources are the competitors' own public pages; vendor claims are reported as vendor claims.

| Product | What it is (official description) | Relevance to ShadyCut |
|---|---|---|
| **AquaEdits** (aquaedits.com) | "Long-form AI VOD editor" for gaming creators. Takes a VOD, returns a finished MP4 or an editable Premiere Pro XML / DaVinci Resolve project. Credit-based pricing with a free trial. | Closest competitor in category. Uses a template family of 29 URLs: platform pages (Twitch, Kick, YouTube, VOD-to-YouTube), one game page (GTA 6), seven "X alternative" pages, six guides, a comparison hub, NLE pages. Their pages share one template and repeated copy (thin on game-specific substance); comparison pages disclose that they are vendor-published and date their price checks. **Lesson: the format works; the weak spot is real, game-specific evidence.** |
| **Eklipse** (eklipse.gg) | AI clipper for streamers. Connects to Twitch/Kick/YouTube/Facebook, detects moments (kills, clutches, reactions, audio/chat spikes), makes 9:16 clips with captions and templates, schedules posts. Claims 3,000+ supported games. | Different job: short vertical clips and publishing. No story or timeline handoff found. Genuinely better fit for creators who want Shorts/TikTok clips. |
| **Opus Clip** (opus.pro) | AI tool that turns long videos into short clips (up to 15 minutes each), with captions, reframing, and publishing. Broad audience (podcasts, vlogs, marketing); gaming is one listed genre, no named games. Premiere/DaVinci export is marked on Pro/Business plans in its pricing table. | Different job (clips, broad audience). A fair comparison is "clips vs. one story with game context". |
| **CapCut** (capcut.com) | General-purpose editor (desktop, mobile, web) with AI helpers: auto captions, remove filler words, smart search, auto cut, auto reframe. | Not a clip finder; a manual editor with helpers. Official help says it does not import/export projects from third-party editors such as Premiere. Not a like-for-like alternative, so no standalone "CapCut alternative" page in batch 1 (see section 8). |
| **StreamGen**, Descript, VEED, Klap | Not researched in depth in this batch. | Candidates for later; verify before writing. |

Where ShadyCut is genuinely different: game-specific context (Game Profiles), session-wide story construction anchored on streamer speech, real long-session case studies, and an editable Premiere timeline carrying editorial notes. Where it is **not** better: Shorts/vertical clips, captions, social publishing, console capture, game coverage breadth, availability (private beta), any form of pricing transparency today.

Search-intent finding: platform and "alternative" queries are crowded by AquaEdits-style template pages. We chose pages where ShadyCut has something concrete to add (real Arena Breakout evidence, Premiere workflow, honest "clips vs. story" framing) instead of rebuilding their page list.

Keyword data: **no volumes, difficulty scores or traffic estimates are used**; none were available from a reliable source in this workstream. Keyword targets below are intent hypotheses to validate in Google Search Console after indexing.

## 1b. Voice and pillars (owner direction, Nov 30, 2026)

- Keep the Shady voice: direct, confident, creator-first ("Play more. Edit less."). Be accurate without sounding apologetic.
- Lead with creator problems, current value and the future vision. Do not turn pages into lists of unsupported features. Limits appear once, plainly (editable timeline by design, Premiere Pro first, private beta) and in FAQ answers, not as long "does not do" tables.
- Every page shows the three pillars in a strip under the opening answer: **Time** (Give gamers their time back), **Creative direction** (Help creators discover content ideas), **Quality** (Help creators make content worth publishing).
- Future capabilities (Shorts, multiple outputs, Creator Intelligence) appear only as labelled "Where we're heading". Nothing implies automated Shorts exist today.

## 3. Selected pages (batch 1)

| # | URL | Type | Primary intent / keyword | Secondary |
|---|---|---|---|---|
| 1 | `/solutions/ai-gaming-video-editor/` | Pillar | "AI video editor for gaming" | AI gameplay editing, long-form gaming video editor |
| 2 | `/solutions/arena-breakout-video-editor/` | Game | "Arena Breakout video editor" | Arena Breakout stream to YouTube, extraction shooter editing |
| 3 | `/guides/turn-gameplay-into-youtube-videos/` | Guide | "how to turn gameplay into YouTube videos" | edit hours of gameplay faster, find moments in a long session |
| 4 | `/guides/premiere-pro-gaming-workflow/` | Workflow guide | "AI gaming video editor for Premiere Pro" | editable XML timeline, gameplay first cut |
| 5 | `/alternatives/opus-clip-alternative-for-gaming/` | Alternative | "Opus Clip alternative for gaming" | clips vs full video |
| 6 | `/alternatives/eklipse-alternative-for-gaming/` | Alternative | "Eklipse alternative" | AI gaming highlights vs story-driven editing |
| 7 | `/alternatives/capcut-alternative-for-gaming/` | Alternative (different approach) | "CapCut alternative for gaming creators" | cut-first vs decide-first editing |
| 8 | `/guides/gaming-shorts-ideas-from-gameplay/` | Guide | "gaming Shorts ideas from gameplay" | find Shorts ideas in long sessions, creative discovery |
| 9 | `/guides/ai-gaming-highlights-vs-story-driven-editing/` | Guide | "AI gaming highlights vs story-driven editing" | highlights vs story, why highlight generators fail |

Why the three additions are justified: CapCut is the largest general-purpose tool gaming creators already use, so a "different approach to the same problem" page captures real comparison intent without claiming equivalence. Shorts discovery is the most common follow-up question to every long-video page and the clearest bridge to the creative-discovery vision. Highlights vs story is the core product argument and gives the clip-tool pages one canonical page to link to.

Information architecture: three new evergreen content types (`solutions`, `alternatives`, `guides`) handled by the existing route/sitemap generators (one-line addition to `CONTENT_TYPES`). They are **not** News items and have no index pages (no empty category pages). Primary navigation is unchanged; a compact "Explore" row is added to the shared footer.

## 4. Per-page strategy

1. **AI gaming video editor** — Audience: streamers/YouTubers with long recordings. Opportunity: define the category honestly (clip tools vs. general editors vs. story-first long-form). Evidence: Chowds and 1ceStream case studies; game support tiers. Conversion: See how it works / Apply for beta. Links to: How It Works, Features, Games, both case studies, all other batch pages.
2. **Arena Breakout** — Audience: Arena Breakout streamers. Opportunity: only supported game with a dedicated profile and a public case study. Evidence: Chowds case study (Aug 2, 2026: two-hour stream, three raids, 7.5-minute proposed draft, ~15–20 min processing, creator permission), Oct 16, 2026 update (ABI profile work, 10 raid attempts reconstructed from a 3h+ recording). Clearly separates Arena Breakout (supported) from Arena Breakout Infinite (in development). Conversion: Explore the real session example.
3. **Gameplay to YouTube** — Audience: creators stuck between recording and publishing. Value: the "what should this video be about" problem, Time + Creative Direction pillars. Useful with or without ShadyCut. Conversion: read related workflow; soft beta CTA.
4. **Premiere workflow** — Audience: Premiere editors. Evidence: the tested Premiere import tutorial and real screenshots. Spells out what the XML contains and what it does not.
5. **Opus Clip alternative** and 6. **Eklipse alternative** — Audience: creators comparing tools. Fair framing: when to choose them instead, what ShadyCut does not do, dated sources, no unsupported superiority claims, no pricing figures (readers are sent to the vendor's pricing page).

## 5. Evidence register

| Fact | Source | Status |
|---|---|---|
| Two-hour Arena Breakout stream, three raids, 7.5-minute proposed draft, ~15–20 min processing, creator permission | `/case-studies/from-a-two-hour-stream-to-one-story-worth-watching` (Aug 2, 2026) | Public, approved |
| Genshin session → Odette story, first-cut draft, ~month of iteration | `/case-studies/from-an-odette-pull-to-a-complete-story` (Sep 5, 2026) | Public, approved |
| ABI profile from a 3h+ recording; 10 raid attempts reconstructed; distinguishes raid / lobby / results / replay | `/updates/shadycut-development-update-october-2026` (Oct 16, 2026) | Public |
| Premiere import steps, `editable_timeline.xml`, sequences, no generated transitions/music | `/articles/how-to-import-shadycut-xml-into-adobe-premiere-pro` (Nov 29, 2026) | Public |
| 13h 07m source recording (47,246 s); 29 raids detected (18 successful, 11 failed); 100 screen-state segments (raid, lobby, results); proposed story of 28:00 in 6 chapters; 37 flagged spoken-reaction moments (10 disbelief, 12 strong language, 15 chat references) | Report-Lab approved v1.0 (frozen, approved Nov 29, 2026), read-only; session processed Nov 2026 | **Verified against saved session data and approved by the owner for public aggregate use.** Published as aggregate figures only; tester identity, internal paths, model/token details and implementation specifics are excluded. The 28 minutes is a proposed story, not a finished video and not a time-saved claim. |

## 6. Current capability versus future vision

Each page uses fixed labels: **Available in private beta**, **In development**, **Vision**. Creator Intelligence, session/video preferences, multiple outputs from one session, Shorts, captions and direct platform links appear only under "vision" or "not yet", worded as "we're exploring / our goal is". Proprietary details (prompts, detectors, architecture) are not described.

## 7. SEO and GEO implementation checklist (applied to every page)

Unique readable URL, title, meta description, single H1, logical headings, direct answer in an "At a glance" box near the top, definitions and a limitations section, canonical and Open Graph via the existing build, hero image with alt text, visible **Published** and **Last reviewed** dates plus product status, matching `datePublished`/`dateModified` in JSON-LD (`Article`, `BreadcrumbList`, `FAQPage` only where the FAQ is visible), external citations to official sources, sitemap inclusion through the generator, server-rendered HTML with no JavaScript needed for content.

Crawler policy: `robots.txt` allows all user agents and disallows only `/templates/`. No AI-crawler-specific rules exist. **No policy change is proposed or made** (see final report).

## 8. Maintenance and expansion

- Re-review competitor pages at least quarterly or when a vendor changes pricing/features; update "Last reviewed" **only** when the content was actually re-checked. Each page keeps its dates in two places (visible meta row and JSON-LD). Competitor pages state their review date in the table header and the review note.
- Re-verify game-support wording whenever `/games/` changes.
- Next candidates: AI Twitch VOD editor (once the honest source story is settled), CapCut guide ("when CapCut is enough, when it is not"), extraction-shooter editing, story-driven editing vs highlights, finding the best moments in a long session, Resolve/other editors when supported, the 13h/29-raid session as a full case study (needs an owner-approved narrative), and a game-by-game page once ARC Raiders or Rust profiles mature.

## 9. Future expansion workstream: Creator Playbook (proposed, not implemented)

Status: **idea stage. No pages, content type, routes or navigation exist for this.** Revisit only after the first nine pages are reviewed and published. Owner direction: Nov 30, 2026.

### Purpose
Genuine editorial and content-creation knowledge for gamers and streamers, useful before anyone uses ShadyCut. Written by and for experienced gamers and creators in the Shady voice, not corporate marketing. Pages must stand on their own as good advice; ShadyCut appears as context, never as the point.

### Candidate topics
| Topic | Main concepts | Pillar |
|---|---|---|
| One gaming session, seven different video ideas | output types, content ideation, editorial perspectives | Creative direction |
| Find your gaming content style | creator identity, personal editing preferences | Creative direction |
| Define your signature content format | recurring formats, consistent video style | Quality |
| How to turn your livestream into a story | storytelling, creative direction | Creative direction |
| Not every kill deserves a highlight | quality over quantity, audience engagement | Quality |
| What makes a great gaming video hook? | audience engagement, storytelling | Quality |
| One raid, multiple stories | editorial perspectives, content ideation | Creative direction |
| Stop creating random content | recurring formats, consistent style | Time, Quality |
| Teach your AI editor your content style | personal preferences, Creator Intelligence (vision) | Creative direction |
| From streamer to storyteller | creator identity, storytelling | Creative direction |

Several overlap (for example the two "one session, many ideas" topics and the two style topics). Before building, merge to fewer, stronger pages, in line with the repository's "fewer, stronger pages" rule. Existing pages already cover parts of this ground (gameplay to YouTube guide, Shorts ideas, highlights vs story) and should be linked rather than duplicated.

### Creator Intelligence guardrails
- Creator Intelligence (learning a creator's preferences and adapting editorial suggestions) is a **long-term vision**. It is labelled "Vision / where we're heading" wherever it appears and is never described as available, in beta or in testing.
- No claims that ShadyCut learns, remembers or personalizes today. No invented examples of personalization output.
- "Teach your AI editor your content style" is written first as a tool-agnostic exercise (define your style on paper, brief any editor with it); the ShadyCut vision is a short closing section.
- Any ShadyCut capability stated must match the current-versus-vision rules in section 6.

### Before implementation
1. Owner approves topic list and merges.
2. Decide the content type and URL pattern (for example `/playbook/<slug>/`) and whether it needs an index page; add it through `CONTENT_TYPES` only after approval.
3. Reuse the landing-page template, Published and Last reviewed dates, and the three-pillar strip.
4. Only real evidence: public case studies and the approved aggregate session figures. No invented creator quotes, audience numbers or benchmarks.
5. Add to the sitemap and footer only on publication.
