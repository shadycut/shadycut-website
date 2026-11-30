# Image production brief: nine evergreen pages

Status: brief only. The images currently on the pages are procedural placeholders (original vector-style art made in code). They are meant to be replaced by your AI-generated visuals. No paid image API was used and none will be.

Drop the finished files into any folder and tell me the path. I will resize, convert to JPG and WebP, create the 640x360 thumbnails, run the build and tests, and replace the placeholders in place. Filenames below are the ones the pages already point to, so the swap needs no content changes.

## 1. Shared visual direction

Use this block at the start of every prompt:

> STYLE: premium cyberpunk gaming concept art, painterly digital illustration with cinematic lighting, dark environment (near-black violet space #080a16 and deep navy), neon rim light in Electric Cyan (#00d9ff), Cyber Purple (#8b5cf6) and Neon Magenta (#ff168f), with one small selective accent of Cyber Yellow (#ffd34d). Restrained and premium, not cluttered. Atmospheric haze, soft bloom, subtle film grain, high contrast, rich depth. Same family as a moody game key-art: night skies, misty forests, rain-slick neon cities, glowing HUD-less light effects.

Use this block at the end of every prompt (or in the negative-prompt field):

> NEGATIVE: no text, no letters, no numbers, no captions, no watermark, no logos or brand marks, no user-interface panels, no application windows, no charts or statistics, no readable screens, no faces in close-up, no real people, no copyrighted characters. Any screen in the scene shows only abstract light or blurred scenery.

Rules that apply to everything:

- No generated text of any kind, no fake application interfaces, no fake statistics, no competitor logos or lookalikes.
- Variety: each image has its own setting, palette emphasis and composition. Do not reuse a scene between pages.
- Keep a calm area. Heroes sit behind the page title (see placement), so the centre of the frame stays dark and low-detail.
- The authentic Report-Lab crops (`r-overview`, `r-raids`, `r-timeline`, `r-glance`, `r-chapters`) and the real Premiere Pro screenshot on the Premiere page stay as they are. They are not part of this brief.

## 2. Technical specification

| Item | Hero | Inline figure | Related-card thumbnail |
| --- | --- | --- | --- |
| Aspect ratio | 16:9 | 4:3 | 16:9 (I derive it from the hero) |
| Generate at | 3200 x 1800 | 2400 x 1800 | n/a |
| Delivered on site | 1600 x 900 | 1200 x 900 | 640 x 360 |
| Formats | JPG + WebP (matching `assets/landing`) | JPG + WebP | JPG + WebP |
| Target weight | under 200 KB JPG | under 120 KB JPG | under 45 KB JPG |
| Colour | sRGB | sRGB | sRGB |

If your tool cannot hit the exact size, any larger image with the same aspect ratio is fine. I will crop and scale.

### Hero placement and cropping

- The hero is the page header backdrop, not a banner. It is anchored to the top of the page, covers up to 640 px of height, has a dark radial overlay behind the title and fades to the page colour at the bottom.
- On desktop (about 1280 px) the whole width shows, with the vertical band between roughly 5% and 70% of the image height visible. Keep the subject in that band.
- On phones the image is cropped to its centre (about the middle 40% of the width). The subject can sit left or right on desktop, but put atmosphere (moon, haze, light beams, sky) in the centre, so the mobile crop still looks intentional.
- Keep the central 40% of the frame darker and softer than the sides. The page title sits there.
- Nothing important in the bottom 30%. It fades out.

### Inline figure placement and cropping

- Shown at roughly 460 px wide next to a short text block, or 620 px wide when centred. Rounded corners, 1 px neon border. They are cropped to 4:3 with `object-fit: cover`, so keep the subject in the middle 80%.
- On phones the figure sits above its text at full column width.

## 3. The pages

### 3.1 AI video editor for gaming

- URL: `/solutions/ai-gaming-video-editor/`
- Page title: AI Video Editor for Gaming: Play More, Edit Less
- Pillars: time, creative direction, quality

**Hero**: `ai-gaming-video-editor-hero` (3200x1800, 16:9)

- Concept: a creator's night-time desk seen from behind, two monitors glowing with abstract light, a rain-lit skyline in the window. Calm, "your time back".
- Prompt: `[STYLE] A dark gaming creator's desk at night seen from behind over the shoulder of a silhouetted streamer wearing a headset. Two large monitors glow with abstract cyan and violet light, their screens show only soft blurred landscape colour, nothing readable. A tall window to the left shows a rain-slick neon city skyline under a large pale moon. Magenta rim light on the headset, a small warm Cyber Yellow desk lamp glow at lower left. The centre of the frame is dark and quiet, subject weight on the right third. Wide cinematic composition, shallow depth of field, haze. [NEGATIVE]`
- Alt text: Illustration of a streamer at a night-time desk with two glowing monitors and a neon city skyline outside the window.

**Inline**: `m-ai-mic` (2400x1800, 4:3), after "What ShadyCut does today"

- Concept: voice and gameplay together. A headset and a microphone glowing with a flowing sound ribbon that leads into a game landscape on a screen.
- Prompt: `[STYLE] Close, slightly low-angle view of a condenser microphone and a gaming headset on a dark desk. A ribbon of cyan and magenta sound-wave light flows from the microphone across the frame towards a monitor showing a moody fantasy mountain landscape at dusk, no HUD, no text. Violet haze, small Cyber Yellow glint on the microphone grille. Subject in the centre, soft bokeh background. [NEGATIVE]`
- Alt text: Illustration of a microphone and headset with a ribbon of sound light flowing toward a game landscape.

### 3.2 Arena Breakout video editor

- URL: `/solutions/arena-breakout-video-editor/`
- Page title: Arena Breakout AI Video Editor: From Raids to a Story

**Hero**: `arena-breakout-video-editor-hero` (3200x1800, 16:9)

- Concept: a lone tactical operator on a misty ridge at night, supply crates parachuting in, a green extraction flare far away. Raid-and-extract mood without using the game's assets.
- Prompt: `[STYLE] A lone armoured tactical operator silhouetted on a rocky ridge at night, small in frame, overlooking a misty pine valley under a huge violet moon. Two supply crates descend on parachutes edged with cyan and magenta rim light in the upper sky. A faint green extraction smoke column rises in the far distance, a tiny Cyber Yellow spark of a distant fire. Layered ridgelines fading into haze. Dark centre, operator at left third. Generic military-style gear, no insignia, no weapons brand, no logos. [NEGATIVE]`
- Alt text: Illustration of a lone operator on a misty ridge at night while supply crates parachute down under a large moon.

**Inline 1**: `m-arena-airdrop` (2400x1800, 4:3), after "Why raid-based games are awkward to edit"

- Prompt: `[STYLE] A supply crate hanging from a glowing cyan-edged parachute descends over the ruined silhouette of a concrete compound at night, a second crate far away with a magenta parachute. Low fog between the ruins, a pale moon top left, tiny warm Cyber Yellow window lights in the ruins. Dramatic upward-looking composition, crate in the upper centre. [NEGATIVE]`
- Alt text: Illustration of a supply crate parachuting in over a ruined compound at night.

**Inline 2**: `m-arena-ridge` (2400x1800, 4:3), after "Story first, not kill count first"

- Prompt: `[STYLE] Back view of a lone tactical figure standing on a high ridge at dusk, looking at an enormous amber-and-violet moon over a misty valley with distant pine silhouettes. Cyan rim light on the figure's shoulder, soft magenta haze in the sky. Quiet, reflective, "the run that went wrong, then right". Figure at the left third. [NEGATIVE]`
- Alt text: Illustration of a lone operator on a ridge under a huge moon.

**Keep**: `r-raids` (real report crop, raid outcomes across the recording).

### 3.3 Turn gameplay into YouTube videos

- URL: `/guides/turn-gameplay-into-youtube-videos/`
- Page title: How to Turn Gameplay Into YouTube Videos

**Hero**: `turn-gameplay-into-youtube-videos-hero` (3200x1800, 16:9)

- Concept: hours of footage becoming one clear video. A winding ribbon of glowing film frames curves from the foreground to a bright beacon on the horizon.
- Prompt: `[STYLE] A long ribbon of floating glowing film-strip frames, each frame showing only abstract blurred landscape colour, winds from the lower left foreground across a dark reflective neon plain towards a single bright Cyber Yellow beacon of light on the horizon, with light beams rising into a violet night sky and a small moon. A faint city skyline silhouette on the horizon. Frames edged in cyan, violet and magenta, shrinking with distance. Dark centre, wide cinematic. [NEGATIVE]`
- Alt text: Illustration of a winding ribbon of glowing film frames leading to a bright beacon on a neon horizon.

**Inline 1**: `m-turn-triage` (4:3), after "Step 3: Triage the footage in passes"

- Prompt: `[STYLE] A tidy wall of twelve floating glowing rectangular frames in a dark space, a handful lit up bright green-cyan with a clean check-mark-shaped light trail, the rest dimmed and fading into shadow. Frames show only abstract blurred colour. Perspective grid floor reflecting cyan light. No text, no actual check-mark glyphs, just light shapes. [NEGATIVE]`
- Alt text: Illustration of a wall of clips where a few glow brightly as keepers and the rest fade.

**Inline 2**: `m-turn-roughcut` (4:3), after "Step 4: Build the rough cut before you polish"

- Prompt: `[STYLE] A horizontal rack of glowing coloured light bars in violet, cyan, green and magenta, arranged like stacked tracks, with a thin bright white vertical line crossing them, floating over a dark desk with a soft cyan reflection. A small floating pointer made of light. Abstract, no interface chrome, no text. [NEGATIVE]`
- Alt text: Illustration of stacked coloured light tracks crossed by a bright vertical line.

### 3.4 Premiere Pro gaming workflow

- URL: `/guides/premiere-pro-gaming-workflow/`
- Page title: AI Gaming Video Editor for Premiere Pro: The ShadyCut Workflow

**Hero**: `premiere-pro-gaming-workflow-hero` (3200x1800, 16:9)

- Concept: a proposal handed to an editor. Two glowing monitors across a dark room linked by a flowing light cable, a silhouetted editor between them.
- Prompt: `[STYLE] A dim editing studio at night. On the left, a monitor glows with floating cyan story-card shapes (abstract rounded rectangles of light), on the right a second monitor glows magenta with horizontal bands of light like tracks. A flowing ribbon of violet and cyan light travels through the air from one to the other, with small glowing cards riding along it. A silhouetted editor in headphones sits between them from behind. Skyline glow through a far window. Dark centre, symmetrical but not rigid. No readable interface. [NEGATIVE]`
- Alt text: Illustration of two glowing monitors linked by a ribbon of light, with an editor silhouetted between them.

**Inline 1**: `m-premiere-handoff` (4:3, displayed narrow at ~620 px), after "What lands in Premiere Pro"

- Prompt: `[STYLE] A small stack of glowing story-card shapes on the left passing through a bright Cyber Yellow node into a neat set of horizontal light tracks on the right, connected by a smooth violet and cyan light stream, on a dark glossy surface with soft reflections. Minimal, elegant, abstract, no interface chrome. [NEGATIVE]`
- Alt text: Illustration of story cards flowing through a glowing node into an editor-style track layout.

**Inline 2**: `m-premiere-session` (4:3), after "The workflow in five steps"

- Prompt: `[STYLE] A grid of nine floating translucent frames showing abstract blurred cinematic colour above a long thin glowing line with five small coloured beads (cyan, magenta, yellow, green, violet) marking positions along it, over a dark perspective grid floor. Calm, ordered. [NEGATIVE]`
- Alt text: Illustration of a grid of session moments above a row of glowing markers.

**Keep**: the real Premiere Pro screenshot (`assets/articles/premiere-xml-guide/06-timeline.jpg`) and `r-glance`.

### 3.5 Gaming Shorts ideas from gameplay

- URL: `/guides/gaming-shorts-ideas-from-gameplay/`
- Page title: How to Find Gaming Shorts Ideas From Your Gameplay

**Hero**: `gaming-shorts-ideas-from-gameplay-hero` (3200x1800, 16:9)

- Concept: three vertical "phone-shaped" panes of light floating above a rainy neon night city, each holding a different mood.
- Prompt: `[STYLE] A rain-slick neon city at night in violet and magenta, a large pink moon at far left. Three tall vertical glowing rounded panes hover in the air above the skyline like floating phone screens, one cyan, one magenta, one Cyber Yellow, each showing only an abstract blurred landscape silhouette, nothing readable. Light streaks and mist at street level. Dark centre, panes slightly right of centre but kept lower in the frame. [NEGATIVE]`
- Alt text: Illustration of three glowing vertical screens floating above a neon city at night.

**Inline 1**: `m-shorts-phones` (4:3), after "Why Shorts ideas are hard to find"

- Prompt: `[STYLE] Three tall glowing vertical panes standing like portals on a reflective neon grid floor, tilted slightly, cyan, magenta and yellow rim light, each containing a different abstract mountain-and-moon silhouette in its own colour. Stars above, soft fog below. [NEGATIVE]`
- Alt text: Illustration of three glowing vertical screens on a neon grid floor.

**Inline 2**: `m-shorts-flags` (4:3), after "How to hunt for them in a long session"

- Prompt: `[STYLE] A long dark horizontal band of faint vertical tick lights, like a night-time timeline, with five tall thin beams of coloured light (cyan, magenta, yellow, violet, green) rising from it, each topped with a small glowing pennant shape. Violet haze above, soft glow pooling below each beam. No text. [NEGATIVE]`
- Alt text: Illustration of a long timeline with five glowing flags marking standout moments.

### 3.6 Highlights vs story-driven editing

- URL: `/guides/ai-gaming-highlights-vs-story-driven-editing/`
- Page title: AI Gaming Highlights vs Story-Driven Editing

**Hero**: `ai-gaming-highlights-vs-story-driven-editing-hero` (3200x1800, 16:9)

- Concept: two ways of reading the same footage. Left half: sharp isolated spikes of light. Right half: one continuous glowing path winding to a beacon.
- Prompt: `[STYLE] A dramatic split composition at night under a pale moon. Left half: a plain of tall thin magenta light spikes rising sharply at uneven intervals from dark ground, isolated and loud. Right half: a single continuous cyan and violet river of light winds through misty pine hills to a bright Cyber Yellow beacon on a distant peak. A faint vertical light seam divides the halves. Dark soft centre, balanced. No text, no chart axes. [NEGATIVE]`
- Alt text: Illustration of sharp magenta light spikes on the left and a winding path of light leading to a beacon on the right.

**Inline 1**: `m-highlights-spikes` (4:3), after "Two lenses on the same footage"

- Prompt: `[STYLE] Rows of thin glowing vertical bars of different heights on a dark plain, mostly dim grey-violet with four tall bars blazing magenta, tiny Cyber Yellow sparks above the tallest. A subtle horizon glow behind. Abstract, not a chart, no axes or labels. [NEGATIVE]`
- Alt text: Illustration of many dim bars with a few tall magenta spikes.

**Inline 2**: `m-highlights-arc` (4:3), after "What the story lens looks like at scale"

- Prompt: `[STYLE] A single glowing cyan line travels in a gentle wave across a dark misty landscape, dips, then climbs steeply to a bright Cyber Yellow beacon on a peak, with two small glowing beads along it (cyan and magenta) and a soft cone of light rising from the beacon. Night sky with stars. [NEGATIVE]`
- Alt text: Illustration of a glowing path that dips and then climbs to a bright beacon.

**Keep**: `r-chapters` (real report crop).

### 3.7 Opus Clip alternative for gaming

- URL: `/alternatives/opus-clip-alternative-for-gaming/`
- Page title: Opus Clip Alternative for Gaming Videos: Clips vs One Story
- Reminder: no Opus Clip logo, no lookalike branding, no UI.

**Hero**: `opus-clip-alternative-for-gaming-hero` (3200x1800, 16:9)

- Concept: speed and quantity. Many slanted frames of light racing through lanes.
- Prompt: `[STYLE] A high-speed abstract scene on a dark violet grid plain: dozens of slanted glowing frames in cyan, magenta, violet and yellow streak through the air in layered lanes with motion trails and speed lines, each frame showing only blurred colour. A large soft magenta glow in the centre-back. Sense of fast, many, short. Dark centre, frames concentrated left and right. [NEGATIVE]`
- Alt text: Illustration of many slanted glowing frames racing through neon lanes.

**Inline**: `m-opus-lanes` (4:3), after "Where Opus Clip is the better fit"

- Prompt: `[STYLE] Five parallel lanes of slanted glowing rectangular frames in cyan, magenta, violet, green and yellow, evenly spaced like a fast conveyor, with soft motion blur at the edges and a dark background. Abstract, orderly, quick. [NEGATIVE]`
- Alt text: Illustration of parallel lanes of slanted glowing clips.

### 3.8 Eklipse alternative for gaming

- URL: `/alternatives/eklipse-alternative-for-gaming/`
- Page title: Eklipse Alternative for Gaming Creators: Highlights vs Story-Driven Editing
- Reminder: no Eklipse logo, no lookalike branding.

**Hero**: `eklipse-alternative-for-gaming-hero` (3200x1800, 16:9)

- Concept: the big moment. An esports-style stage with spotlights and a crowd silhouette, a burst of light at the centre.
- Prompt: `[STYLE] A dark esports arena seen from the crowd: silhouetted audience in the foreground with a few raised glowing cyan light-sticks, four coloured spotlight beams (cyan, magenta, violet, yellow) cutting through haze, and at the stage centre a radiating burst of Cyber Yellow light rays around a glowing ring. No scoreboard text, no logos, no banners. Dark centre top, burst slightly low-centre. [NEGATIVE]`
- Alt text: Illustration of an esports-style arena with spotlight beams, a crowd silhouette and a burst of light on stage.

**Inline**: `m-eklipse-burst` (4:3), after "Where Eklipse is the better fit"

- Prompt: `[STYLE] A glowing ring with a bright triangular shape of light at its centre, surrounded by a radial burst of thin cyan and Cyber Yellow light rays, over a dark violet haze. The triangle is an abstract light shape, not an app icon. [NEGATIVE]`
- Alt text: Illustration of a glowing ring inside a burst of light rays.

### 3.9 CapCut alternative for gaming

- URL: `/alternatives/capcut-alternative-for-gaming/`
- Page title: CapCut Alternative for Gaming Creators: Start From the Story, Not the Timeline
- Reminder: no CapCut logo, no lookalike branding.

**Hero**: `capcut-alternative-for-gaming-hero` (3200x1800, 16:9)

- Concept: two valid starting points. A fork in a neon road: one road to a tower of glowing tracks, the other to a story beacon.
- Prompt: `[STYLE] A figure seen from behind stands at a fork in a dark glossy road at night under a pale moon. The left road leads to a tall tower of stacked coloured light bars (violet, cyan, magenta) with a thin bright vertical line through it. The right road leads to a glowing Cyber Yellow beacon with small cyan and magenta beads of light on the path. Mist, distant ridges, reflective ground. Dark centre. No signposts, no text. [NEGATIVE]`
- Alt text: Illustration of a figure at a fork in a neon road, one path to a tower of light tracks and one to a glowing beacon.

**Inline**: `m-capcut-desk` (4:3), after "The same problem, two ways in"

- Prompt: `[STYLE] A dark desk with a glowing wide panel of stacked coloured light tracks (violet, cyan, green, magenta) and a thin bright vertical line, a small pointer made of light hovering at the lower right, soft cyan reflections on the desk surface. Hands-on, tactile mood. Abstract, no interface chrome, no text. [NEGATIVE]`
- Alt text: Illustration of a desk with a glowing track layout and a pointer, suggesting hands-on editing.

### 3.10 Related-card thumbnails (not page heroes)

These two are only used in the "Keep exploring" cards.

- `features-thumb` (1920x1080 master, 16:9): `[STYLE] Two floating glowing panels in a dark violet space, one holding a grid of abstract frames, the other a soundwave ribbon, joined by a thin cyan light link with a yellow node. [NEGATIVE]`. Alt text: empty (decorative).
- `games-thumb` (1920x1080 master, 16:9): `[STYLE] Three tall glowing oval portals side by side at night in cyan, magenta and yellow, silhouetted ridgelines below, stars above. [NEGATIVE]`. Alt text: empty (decorative).

Each hero also becomes that page's related-card thumbnail (640x360) and social card, so keep each hero readable when scaled down. Keep a clear subject.

## 4. Integration plan once images are supplied

1. Files go to `assets/landing/` using the filenames above (`<slug>-hero`, `m-*`).
2. I convert to JPG and WebP at the delivered sizes, create `<slug>-thumb` at 640x360, and check weights against the targets.
3. `npm run build` regenerates routes, sitemap and social-image metadata; `npm test` must stay green, including the social-image size check.
4. Visual QA on all nine pages at desktop and 375 px before anything is committed.
5. Nothing is pushed or deployed until you say so.

## 5. Diagrams

The earlier text-based workflow diagrams (conceptual flow, track layout, lens comparison and so on) are no longer on the pages. They were replaced with illustrations in the last round and still exist in the branch history (commit `d8ecc1c`, `assets/landing/*-hero.*`). They contain labels, so they only make sense as small inline figures, not as heroes. If you want any of them back as inline workflow diagrams, tell me which, and I will add them without changing approved copy.
