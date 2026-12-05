/* ------------------------------------------------------------------
   rein.dev — chapters, third set: Sabuj, BrainAI, Horde Control,
   No Filter, Picaku, Zangetsu Studio, VLC Redesign.
   Same rules as chapters.mjs: every claim comes from the repo's own
   README, its docs, or the GitHub API. Picaku's repository is private,
   so its chapter carries no source link and no infrastructure detail.
   ------------------------------------------------------------------ */

export const chaptersC = [
  /* ══════════════════════════ SABUJ ══════════════════════════ */
  {
    slug: 'sabuj-planthouse',
    repo: 'Sabuj-PlantHouse',
    title: 'Sabuj',
    kicker: 'A shop with no backend, yet',
    accent: { light: '#275D35', dark: '#7CC48A' },
    langs: ['JavaScript'],
    topics: ['vanilla-js', 'three.js', 'e-commerce', 'procedural-art'],
    pitch:
      'The storefront of a Kolkata plant nursery — shop, checkout, OTP accounts, order tracking — where every plant has a goofy mascot drawn in code.',
    constraint: {
      q: 'The nursery has no backend yet. How much of the shop can you build anyway?',
      a: 'All of it. Every page talks to one data layer, and one flag decides whether the answers come from local files or from REST. Attaching the server is a config change, not a rewrite.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'plant',
        cols: 12,
        label: 'Seeded, not drawn',
        note: 'A small spec plus a hash of the product id — the same plant on every page, every visit. Change the pot and it is redrawn. A reconstruction of art.js, not the file itself.',
      },
      { type: 'shot', img: 'sabuj-planthouse-0', cols: 6, shape: 'lens', align: 'top', caption: 'Product page — the mascot redrawn in the chosen pot', kind: 'live' },
      {
        type: 'diagram',
        id: 'sabuj',
        cols: 13,
        label: 'One data layer, two answers',
        caption: 'The pages never know which side of the flag they are on. Response shapes are identical either way.',
      },
      {
        type: 'code',
        cols: 8,
        label: 'The whole contract, from a page',
        lang: 'js',
        body: `const { items, total } = await Api.listProducts({
  category: "flowering", pet: 1, sort: "rating"
});

Store.add({ id: "p10", name: "Red Joba", unit: 299,
            size: "s", pot: "terracotta" });

document.addEventListener("store:change", updateBadges);`,
        caption:
          'Verbatim from the README. The cart is an event, not a framework — badges, drawer and checkout all just listen for store:change.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'The goofy illustrations',
        body: [
          'Product photos show the real plant. Everywhere else a plant is drawn by code: twenty types — monstera, snake plant, palm, cactus, bonsai, tuberose spikes, even seed packets — composed from four leaf primitives and a quadratic-curve walker, with a face on the pot that blinks on a random offset and grins on hover.',
          'One SVG filter — feMorphology dilate, flood, merge — draws the sticker outline round the whole silhouette instead of stroking every leaf. The 3D hero follows the same idea in Three.js: a lathe-turned pot, and monstera leaves cut from THREE.Shape with real holes for the fenestrations.',
        ],
      },
      { type: 'slider', imgs: ['sabuj-planthouse-2', 'sabuj-planthouse-3'], cols: 9, caption: 'The Three.js monstera — light and dark', labels: ['Light', 'Dark'] },
      {
        type: 'note',
        cols: 6,
        heading: 'Kolkata, specifically',
        body: [
          'Pincode checks know 7000xx from Howrah from the rest of Bengal. The season band follows Bengal’s calendar — Grishma, Borsha, Sharat, Sheet — and opens on the current one. Plants carry their Bengali names, and the delivery map draws the Hooghly.',
          'Sabuj is Bengali for green.',
        ],
      },
      { type: 'shot', img: 'sabuj-planthouse-1', cols: 6, shape: 'slab', align: 'bottom', caption: 'Illustration library — one generator, every plant', kind: 'live' },
      {
        type: 'note',
        cols: 7,
        heading: 'Status, honestly',
        tone: 'flag',
        body: [
          'It is a frontend, and mock mode says so on the page: the OTP is always 1234, orders live in localStorage, and an order advances itself with time since it was placed so the tracker has something to show.',
          'The README specifies every endpoint the backend must implement, and the one rule it must not skip: the server recalculates prices and totals itself. The client’s figures are for display only.',
        ],
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },

  /* ══════════════════════════ BRAINAI ══════════════════════════ */
  {
    slug: 'brainai',
    repo: 'BrainAI',
    title: 'BrainAI',
    kicker: 'A plan an agent can build from',
    accent: { light: '#085C4D', dark: '#3CD8C0' },
    langs: ['TypeScript'],
    topics: ['agents', 'planning', 'nextjs', 'local-first'],
    pitch:
      'Type one sentence and watch it grow a planning tree with live research and self-taken forks — then compile 45 agent-ready files into a folder on your machine.',
    constraint: {
      q: 'A machine thinks for forty seconds behind a spinner. Has it crashed?',
      a: 'You cannot tell — so the autonomy has to be visible. Children are drawn as dashed drafts the moment their JSON closes, the run narrates itself, and when it stops it says which of six things stopped it.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'tree',
        cols: 13,
        label: 'A wave',
        note: 'Seed, ghosts, nodes, an auto-decided fork, coverage closing. Replayed from the documented run loop.',
      },
      { type: 'shot', img: 'brainai-0', cols: 6, shape: 'slab', align: 'top', caption: 'A decision node — the recommended option, and the one chosen', kind: 'live' },
      {
        type: 'diagram',
        id: 'brainai',
        cols: 13,
        label: 'The wave, and the gate',
        caption:
          'A POST returns 202 and the work runs on the server; SSE only subscribes. A route handler that awaits minutes of model calls dies on the first navigation.',
      },
      {
        type: 'code',
        cols: 8,
        label: 'Seven ways the gateway fails',
        lang: 'text',
        body: `failure kinds
  waf · auth · model_denied · pool_exhausted
  rate_limit · network · parse

per-model failure   → advance the fallback chain
waf / auth          → stop dead
transient           → retry the same model first
truncated           → double the token budget;
                      never switch voice mid-pack`,
        caption: 'Measured against the live gateway, not guessed — written up as ADR-003.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'Compile is a gate, not a button',
        body: [
          'A pack with a hole in it is worse than no pack. The pack map declares 34 coverage keys — some accept variants, some demand a minimum file count, two carry rules: the market file needs a live citation, the legal files need named facts. Every key must point at a node with real evidence before a single file is written.',
          'Then compile is transactional: files go to a temp directory, are secret-scanned in memory, and only then copied into place. A failed scan leaves the previous pack exactly as it was.',
        ],
      },
      { type: 'shot', img: 'brainai-1', cols: 6, shape: 'lens', align: 'bottom', caption: 'Compile blocked — every key without evidence, named', kind: 'live' },
      {
        type: 'note',
        cols: 6,
        heading: 'One engine, two filesystems',
        body: [
          'Locally, projects are real folders and graph.json is a real file. The hosted build runs the same engine against IndexedDB through a small Vfs interface, so keys and projects never leave your browser. One conformance suite runs against both, so the two cannot drift.',
          'One gateway rejects any browser User-Agent — a header a page is not allowed to set. relay/ is a ~120-line worker that rewrites that one header and forwards nothing else.',
        ],
      },
      {
        type: 'note',
        cols: 7,
        heading: 'Status, honestly',
        tone: 'flag',
        body: [
          '34 of 38 requirements done, 12 of 14 tasks. One task asks for a UI rating of 8/10; two independent critic rounds scored it 6, and by its own bar it stays open.',
          'Offline mode is a deterministic planner with nothing researched or reasoned. It is labelled in the top bar, in Settings, and stamped into every file it writes — a harness for the machine, never a shipping path.',
        ],
      },
      {
        type: 'stat',
        cols: 6,
        label: 'The pack',
        items: [
          ['45', 'files compiled'],
          ['34', 'coverage keys'],
          ['13', 'ADRs'],
          ['56', 'tests'],
        ],
        caption: 'Specified before it was built. A PRD of 38 numbered requirements is still the source of truth.',
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },

  /* ══════════════════════════ HORDE CONTROL ══════════════════════════ */
  {
    slug: 'horde-control',
    repo: 'Horde-Control',
    title: 'Horde Control',
    kicker: 'Two things to keep alive',
    accent: { light: '#4A5716', dark: '#A3B44E' },
    langs: ['GDScript'],
    topics: ['godot', 'roguelite', 'pixel-art', 'game-design'],
    pitch:
      'A top-down pixel-art survival roguelite. Defend yourself and a Tower from goblin waves, level up mid-fight, and spend each run’s Cores on a permanent skill tree.',
    constraint: {
      q: 'If the goblins chase you, why not lead them round a corner forever?',
      a: 'Because a Player Hunter is on a leash. Twenty seconds without landing a hit and it converts, permanently, into a Tower Seeker. Kiting stops being a strategy and the safe corner is designed out.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'horde',
        cols: 13,
        label: 'A wave',
        note: 'Three intents: ▲ Tower Seeker, ◆ Player Hunter, ■ Opportunist. The bow aims itself; you only move. Simulated here, not recorded.',
      },
      { type: 'shot', img: 'horde-control-0', cols: 6, shape: 'slab', align: 'top', caption: 'The Tower, a crystal drop, goblins closing from the east', kind: 'live' },
      {
        type: 'diagram',
        id: 'horde',
        cols: 13,
        label: 'One ordered tick',
        caption:
          'Every system steps inside SimLoop on one clock, so a pause or a level-up draft freezes the world in exactly one place.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'The director reads pressure, not timers',
        body: [
          'The Wave Director escalates on a Pressure Metric: threat divided by capacity times twenty seconds. 1.0 means the field would take about twenty seconds to clear at your current output. It is sampled every half second, only while a combat wave is open and outside the grace period after a draft.',
          'Attack slots ring each target — twenty-seven round the Tower for Seekers, seven round the player for Hunters. An enemy with no free slot waits outside the ring instead of piling in.',
        ],
      },
      { type: 'shot', img: 'horde-control-1', cols: 6, shape: 'lens', align: 'bottom', caption: 'Level-Up Draft — the world pauses, one of three', kind: 'live' },
      {
        type: 'note',
        cols: 6,
        heading: 'Every number is written down',
        body: [
          'Thirty design documents came before the code. Every gameplay value lives in a Provisional Values Register, and every design change has a row in a Review Decision Log.',
          'About 750 gdUnit4 cases run headless. One of them fails on purpose, to prove the runner reports failures.',
        ],
      },
      {
        type: 'stat',
        cols: 6,
        label: 'Shipped',
        items: [
          ['8', 'waves a run'],
          ['18', 'upgrade cards'],
          ['20', 'skill nodes'],
          ['~750', 'test cases'],
        ],
        caption: 'A Windows exe and an Android APK, both built and signed by GitHub Actions. No permissions, never online.',
      },
      {
        type: 'note',
        cols: 6,
        heading: 'Status, honestly',
        tone: 'flag',
        body: [
          'A playable prototype: the full run loop and meta progression on one island with three enemy types. Elites, a boss and a second biome are next. Most first runs end before wave eight.',
        ],
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },

  /* ══════════════════════════ NO FILTER ══════════════════════════ */
  {
    slug: 'n0-filtr',
    repo: 'N0-filtr',
    title: 'No Filter',
    kicker: 'Motion, asserted',
    accent: { light: '#3A3836', dark: '#BFBAB5' },
    langs: ['TypeScript'],
    topics: ['nextjs', 'gsap', 'three.js', 'motion'],
    pitch:
      'A studio site for a studio of one — a WebGL brand mark, a Matter.js block pit, wire ropes you can drag, and a harness that gates every change.',
    constraint: {
      q: 'Animation rots quietly. How do you test something whose only output is how it feels?',
      a: 'You write the feel down — durations, eases, distances actually travelled — and assert it. npm run verify has to pass before anything is called done.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'rope',
        cols: 12,
        label: 'A wire',
        note: 'Fourteen verlet points, gravity and distance constraints, pinned at both ends. Drag either frame.',
      },
      { type: 'shot', img: 'n0-filtr-0', cols: 6, shape: 'slab', align: 'top', caption: 'Home — the Open Aperture, in WebGL', kind: 'live' },
      {
        type: 'code',
        cols: 8,
        label: 'npm run verify',
        lang: 'text',
        body: `tokens   138/138   computed styles vs the token table
motion   283/283   durations, eases, distance travelled
visual   judged    screenshot diffs, reviewed by eye
budget     7/7     bundle, route weight, triangles,
                   Lighthouse`,
        caption:
          'Two parallaxes had never once run — gsap.quickSetter(el, "yPercent", "%") silently writes nothing. 267 assertions passed the whole time; none measured distance travelled. Nine now do.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'The catch worth telling',
        body: [
          'Redrawing the card thumbnails added a few dozen elements to each card, and verify:motion reported that the custom cursor no longer lagged the pointer — pointerover fires for every element crossed, so one sweep re-pinned the disc twenty times.',
          'Fixing it failed a different assertion. Two checks had been in direct contradiction — one demanding the disc snap on a move, the other that it lag on the same move — and only the bug satisfied both. Nothing had ever been red, so nobody had read them together.',
        ],
      },
      {
        type: 'diagram',
        id: 'nofilter',
        cols: 12,
        label: 'One loop',
        caption: 'GSAP’s ticker drives Lenis, ScrollTrigger and Matter. There is no second requestAnimationFrame anywhere, and verify:motion probes for one.',
      },
      { type: 'shot', img: 'n0-filtr-1', cols: 6, shape: 'blob', align: 'bottom', caption: 'The block pit — every tile a real dependency', kind: 'live' },
      {
        type: 'note',
        cols: 6,
        heading: 'Simulate it, delete the tuning',
        body: [
          'The wires began as a Bézier with a hand-tuned sag term, which was fine until the frames became draggable. A formula has no memory: no swing, no settle.',
          'Simulating it deleted both tuned numbers. Sag is gravity on a rope cut longer than its gap, and “a stretched wire straightens” is not a rule anyone wrote.',
        ],
      },
      {
        type: 'note',
        cols: 6,
        heading: 'Every label is true',
        body: [
          'There are no stock photographs. Every thumbnail is a specimen plate drawn in code: FIG.04 is the work’s real position in the twelve, and the code is the plate’s actual seed. Where there is no real edition number the field is left out rather than invented.',
          'Several of the twelve case studies are chapters on this site.',
        ],
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },

  /* ══════════════════════════ PICAKU ══════════════════════════ */
  {
    slug: 'picaku',
    repo: 'Picaku',
    title: 'Picaku',
    kicker: 'Every meeting, recallable',
    accent: { light: '#9C3220', dark: '#FF6F5A' },
    langs: ['Python', 'TypeScript'],
    topics: ['rag', 'fastapi', 'pgvector', 'llm'],
    pitch:
      'An AI meeting assistant. Record a meeting, get its summary, decisions and action items, then chat with everything you have ever discussed.',
    constraint: {
      q: 'A chat about one meeting. What stops the model reading the other ninety-nine?',
      a: 'Not the prompt. Scope is a SQL filter on the note, applied before the vector search — so in a scoped thread the other meetings’ chunks are never fetched, and the model physically cannot see them.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'recall',
        cols: 13,
        label: 'Scoped, then global',
        note: 'Chunks from six meetings in one vector store. A scoped thread filters before it searches. Illustrative, from the documented RAG design.',
      },
      {
        type: 'diagram',
        id: 'picaku',
        cols: 14,
        label: 'Sync answers first',
        caption:
          'The sync endpoint saves the raw transcript and returns 200 at once. Extraction and embedding run behind it, so a client never waits on a model.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'Division of labour',
        body: [
          'No single model runs the pipeline. Whisper transcribes. A reasoning model, routed through OpenRouter, turns the transcript into strict JSON — title, a summary scaled to the meeting’s length, decisions, action items — and answers chat.',
          'Embeddings run inside the backend on ONNX Runtime: 384 dimensions, no paid embedding API. Torch was removed from the production image entirely, and the new vectors were parity-checked against the old ones at cosine 1.0.',
        ],
      },
      { type: 'shot', img: 'picaku-0', cols: 6, shape: 'slab', align: 'top', caption: 'A meeting note — summary and key decisions, extracted', kind: 'live' },
      {
        type: 'note',
        cols: 7,
        heading: 'Why the model stays in the cloud',
        tone: 'quote',
        body: [
          'Elsewhere on this site a phone runs the model. This one wrote down why it can’t: a model large enough to return valid structured JSON every time does not fit in a phone’s memory once the OS has taken its share, and one that fits is not reliable enough. The transcript leaves the device for sync and embedding anyway.',
        ],
      },
      {
        type: 'note',
        cols: 6,
        heading: 'Scope belongs to the thread',
        body: [
          'A note has one long-lived thread, and its scope is fixed when the thread is created. A later message that omits the note id inherits it — a client resuming a thread by id alone used to silently widen it to every note.',
          'Short-term memory is the last ten messages, read from the database rather than from the history a client uploads. Both clients had been echoing the question back, so the model saw it twice.',
        ],
      },
      {
        type: 'note',
        cols: 6,
        heading: 'Drafts, never sends',
        body: [
          'A LangGraph agent writes the follow-up email and saves it as a Gmail draft. It runs only when asked — drafting every meeting automatically flooded inboxes — checks that the meeting has real content first, and never sends anything.',
        ],
      },
      {
        type: 'note',
        cols: 6,
        heading: 'Status, honestly',
        tone: 'flag',
        body: [
          'In production on FastAPI, Supabase Postgres with pgvector, and Google sign-in. A Flutter client is in progress against on-device speech models served from Picaku’s own CDN.',
          'The repository is private, so there is no source link here.',
        ],
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },

  /* ══════════════════════════ ZANGETSU STUDIO ══════════════════════════ */
  {
    slug: 'zangetsustudio',
    repo: 'ZangetsuStudio',
    title: 'Zangetsu Studio',
    kicker: 'Scroll is the camera',
    accent: { light: '#A80D27', dark: '#EE5468' },
    langs: ['JavaScript', 'CSS'],
    topics: ['gsap', 'scrolltrigger', 'lenis', 'storytelling'],
    pitch:
      'Fan-made anime universes, each told as one scroll-driven story. Bleach first: Ichigo’s arc in seven chapters, built entirely from Tite Kubo’s own art, run through a single ink pass.',
    constraint: {
      q: 'A story needs pacing. A web page only has a scrollbar. Can scroll carry an arc?',
      a: 'If scroll is the camera. Each chapter is pinned for two or three screens and runs one scrubbed timeline — the fall, the cut, the slam, the reveal — so the reader’s thumb sets the pace of every beat.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'beats',
        cols: 12,
        label: 'Seven chapters, seven beats',
        note: 'Scroll scrubs it, the way each chapter is scrubbed on the site: the fall, the cut, the slam, the stamp, the torn edge, the VS, the ink. Line-art reconstructions of the beats in STORY.md, not the art.',
      },
      { type: 'shot', img: 'zangetsustudio-0', cols: 6, shape: 'slab', align: 'top', caption: 'Ch. 02 — one slash cuts the page in two', kind: 'live' },
      {
        type: 'diagram',
        id: 'zangetsu',
        cols: 13,
        label: 'Art in, one clock out',
        caption: 'Lenis smooths the wheel and feeds ScrollTrigger from GSAP’s ticker, so smoothing and scrubbing run on one clock.',
      },
      {
        type: 'code',
        cols: 9,
        label: 'A chapter is one pinned, scrubbed timeline',
        lang: 'js',
        body: `gsap.timeline({ scrollTrigger: {
    trigger: '#versus', start: 'top top',
    end: '+=180%', scrub: 1, pin: true } })
  .to('.vs-half.l, .vs-half.r',
      { xPercent: 0, duration: 0.6,
        ease: 'power4.in' }, 0)           // slam
  .fromTo('.vs-flash', { opacity: 0 },
      { opacity: 1, duration: 0.05 }, 0.6) // impact frame
  .fromTo('.vs-word span',
      { scale: 4, opacity: 0 },
      { scale: 1, opacity: 1, stagger: 0.1 }, 0.7);`,
        caption:
          'Verbatim from the README. Timelines use explicit fromTo(): a from() inside a timeline with invalidateOnRefresh re-records its hidden start state as its end after a resize.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'The art is real ink',
        body: [
          'Nothing is drawn in code. Every figure is a Kubo chapter cover or manga panel passed through ink.py: greyscale, levels crushed to solid black and paper, saturated reds kept as the one brand red. Line-heavy art flips to white on black for the dark chapters.',
          'Blends are baked, not live — art that sits on flat red is rendered onto red ahead of time, so no full-screen mix-blend-mode is recomposited every frame. And only line-heavy art survives inversion: Ulquiorra’s “The Wrath” cover turned into a white silhouette, so the hero uses ch. 311 instead.',
        ],
      },
      { type: 'shot', img: 'zangetsustudio-1', cols: 6, shape: 'blob', align: 'bottom', caption: 'Ch. 07 — 無月, no moon', kind: 'live' },
      {
        type: 'note',
        cols: 7,
        heading: 'The hard part',
        body: [
          'Chapter 07’s ink flood was first a 120-point clip-path that repainted the whole screen every frame: 128 fps, with nine frames over 25 ms. Drawn on a half-resolution canvas it runs at 142 fps with none.',
          'The chapters after Hueco Mundo stuttered on first view. A trace found two kanji marquees reading scrollWidth inside the frame loop, forcing a layout every frame. Width is measured once now: forced-reflow time fell from 353 ms to 134 ms over the same scroll, and Hueco Mundo went from 118 to 143 fps.',
        ],
      },
      { type: 'shot', img: 'zangetsustudio-2', cols: 6, shape: 'lens', align: 'top', caption: 'Ch. 06 — the halves slam together', kind: 'live' },
      {
        type: 'stat',
        cols: 6,
        label: 'The first universe',
        items: [
          ['7', 'chapters'],
          ['28', 'panels in the bag'],
          ['0', 'build steps'],
          ['143', 'fps, first view'],
        ],
        caption: 'Every visit draws from one shuffled bag of panels for the loader, the marquees and the archive. Nothing repeats until the bag is empty.',
      },
      {
        type: 'note',
        cols: 6,
        heading: 'Status, honestly',
        tone: 'flag',
        body: [
          'Bleach is live: seven chapters, a storyboard and an archive. Dragon Ball, Naruto, One Piece and Jujutsu Kaisen are coming-soon pages, each waiting on a STORY.md written before any timeline.',
          'It is a fan project. The code is MIT; every character and panel belongs to Tite Kubo and Shueisha and is not covered by that licence.',
        ],
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },

  /* ══════════════════════════ VLC REDESIGN ══════════════════════════ */
  {
    slug: 'vlc-redesign',
    repo: 'vlc-redesign',
    title: 'VLC Redesign',
    kicker: 'A design, made into a player',
    accent: { light: '#8A4000', dark: '#FF8A1A' },
    langs: ['C#'],
    topics: ['libvlc', 'wpf', 'media-player', 'windows'],
    pitch:
      'Juxtopposed’s VLC redesign, made real — a modern Windows player running on the VLC you already have: its codecs, its settings, its shortcuts.',
    constraint: {
      q: 'A VLC skin can only reskin the window. What does it take to build the redesign for real?',
      a: 'Stop skinning. Write a real player on libVLC that reads your vlcrc — and where the public API stops, call into libvlccore the way VLC’s own windows do.',
    },
    panels: [
      { type: 'title' },
      { type: 'constraint' },
      {
        type: 'custom',
        id: 'seek',
        cols: 13,
        label: 'A seek bar that has already seen the film',
        note: 'A hidden second player fills a storyboard coarse to fine, then decodes the exact frame wherever the pointer rests. Hover the bar. Simulated, from the documented preview design.',
      },
      { type: 'shot', img: 'vlc-redesign-0', cols: 6, shape: 'slab', align: 'top', caption: 'Fullscreen — one floating controller that fades in and out. Film: Project Hail Mary © Amazon MGM Studios', kind: 'live' },
      {
        type: 'note',
        cols: 7,
        heading: 'Why the skin was retired',
        body: [
          'Before the player, this was a VLC 3 skin: a .vlt built by a script, plus a small helper to hide the bars. Skins can reskin the window and wire buttons to built-in actions, and nothing else.',
          'They cannot do hover-to-show bars, dark menus, smooth corners, the settings sidebar or the waveform — the parts that make the redesign the redesign. So the player replaced it. The skin still builds.',
        ],
      },
      {
        type: 'diagram',
        id: 'vlcredesign',
        cols: 13,
        label: 'One engine, borrowed',
        caption: 'No VLC binaries are bundled. It finds your install, reads your vlcrc and never writes it.',
      },
      {
        type: 'code',
        cols: 8,
        label: 'Where the public API stops',
        lang: 'text',
        body: `libVLC, public API
  play · seek · tracks · volume    ✓
  Effects and Filters              ✗

so: libvlccore, directly
  a libvlc_media_player_t
    is a vlc_object_t
  walk the player's object tree
  set the variables VLC's own
  window sets
    audio filters → audio output
    video filters → video outputs`,
        caption:
          'Layouts follow VLC 3.0’s headers. The same module names, ranges and defaults as VLC, applied live — crop and zoom reset each session, as they do in VLC.',
      },
      {
        type: 'note',
        cols: 7,
        heading: 'The hard part',
        body: [
          'The previews come from a second, silent player, and it has to stay light next to the film. It seeks to keyframes only, runs two decoder threads, paces the storyboard 120 ms apart, steps aside while the film is being sought, and closes its decoder after twenty idle seconds.',
          'It used to hold that decoder and its frame buffers open for the whole film. Frames added for hovers are now capped at 200 — about 20 MB — while the storyboard itself is kept.',
        ],
      },
      { type: 'shot', img: 'vlc-redesign-3', cols: 6, shape: 'blob', align: 'bottom', caption: 'Seek preview — a storyboard frame and its time', kind: 'live' },
      {
        type: 'note',
        cols: 6,
        heading: 'Like your VLC',
        body: [
          'Hotkeys, jump sizes, volume step, maximum volume and snapshot folder all come from vlcrc. The cone volume runs to your VLC maximum, 125% by default. Open in Classic VLC hands the file over.',
          'Online subtitles fill the search in from the file name — Severance.S01E04.1080p.WEB.mkv becomes Severance S01E04 — and the file’s OpenSubtitles hash finds subtitles timed for that exact release first.',
        ],
      },
      { type: 'shot', img: 'vlc-redesign-2', cols: 6, shape: 'lens', align: 'top', caption: 'Effects and Filters — VLC’s own equalizer, applied live', kind: 'live' },
      { type: 'shot', img: 'vlc-redesign-1', cols: 6, shape: 'slab', align: 'bottom', caption: 'Music view — cover art and a waveform seek bar', kind: 'live' },
      {
        type: 'note',
        cols: 7,
        heading: 'Status, honestly',
        tone: 'flag',
        body: [
          'Version 1.3.2 updates itself: it checks the release’s checksums, swaps the exe in place and reopens what you were watching at the same spot. No telemetry.',
          'The exe is not code-signed yet, so SmartScreen warns on first run. The library screen, the subtitle timeline, rebuilt preferences and onboarding are not built. It is not affiliated with VideoLAN or with Juxtopposed.',
        ],
      },
      { type: 'outcome', cols: 5 },
      { type: 'handoff', cols: 6 },
    ],
  },
];
