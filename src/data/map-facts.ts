// Fact cards: what each work on the map is, in plain facts, as things stood when it was made.
// They are the evidence for the scores in map-scores.ts, one line per group of criteria, and a fair text
// to compare works by (same shape, same length), unlike the story pages.
// Rules: facts only, no praise. Written from the time of the work: what existed then, not what came later.
// `ask` holds what a draft could not know from the site; Chris answers, then the line is fixed and the ask removed.
// Where a work came from. 'own': its maker's own idea, no brief. The rest name who set the brief.
export type Kind = 'own' | 'course' | 'competition' | 'internship' | 'thesis';
// A page outline, after humansize's work pages: an intro and a hero, the idea, then one section per design
// decision (what was done, why, and what shows it), a way to try it, and the info. In the maker's voice,
// but every line must stand on the fact card above it.
export type Section = { title: string; did: string; why: string; media?: string };
export type Outline = {
  intro: string; hero: string; idea: string; ideaMedia?: string;
  sections: Section[];
  tryIt?: string;
  info: [string, string][];
  ask?: string[];
};
export type Facts = {
  origin: { kind?: Kind; why: string }; // what set it off, in a sentence; kind left out while unknown
  made: string;   // Substance: what the work is made of, what was designed
  handed: string; // Deliverable: what was handed over at the end
  met: string;    // Encounter, Place: how and where people meet it
  need: string;   // Demand, Framing, Scenario: the need, and whether people had it then
  means: string;  // Tech, Feasible, Conditions: what existed then, what was missing
  state: string;  // Done, Open: how far it got, what others can see or use now
  ask?: string[];
  page?: Outline;
};

export const facts: Record<string, Facts> = {
  'risee': {
    origin: { kind: 'own', why: 'In 2024, its maker built a set of custom LLM bots on Poe, each a written prompt for a task met again and again across languages: reading English, writing English, learning new words, and others. In 2025, most translation tools still worked the conventional way; an LLM was more flexible and fit the context better, and asking an assistant left what was met scattered across chats. Risee brings such prompts to any selected text.' },
    made: 'Software only: a macOS app, first an Electron prototype (March 2025), then built in Swift (summer 2025), rebuilt in Electron (January 2026), then in Swift again (December 2026), smaller and native, keeping the ring and the widget. No hardware. The 2025 Swift version sent review cards on a schedule; they were cut. The Electron version had accounts and a server; the December 2026 version removed them: users bring their own key and choose their model.',
    handed: 'A free, signed and notarized menu bar app that updates itself, released on GitHub (source-available) and through a Homebrew tap. Users bring their own API key.',
    met: 'On a computer screen, over any text the user selects, opened with a keyboard shortcut. Works anywhere.',
    need: 'People reading in a second language already translated selected words, with tools or by asking an AI assistant, and the words were gone once translated. Risee keeps what was met in each place in one list, to review easily, and runs any written prompt on a selection. The daily review showed that what people needed was a handy tool and a light touch, not more to do.',
    means: 'In 2025, LLM APIs and cloud text-to-speech were cheap and available, and translation by LLM followed context better than conventional machine translation. One person built it.',
    state: 'Released in December 2026 (1.0.0 to 1.0.4 that week): anyone can install it with Homebrew, on an Apple-silicon Mac with macOS 14 or later. In daily use by its maker and friends.',
    page: {
      // Sections follow the Risee site (public/Risee, the December 2026 Swift app), plus the story the site leaves out.
      intro: 'A menu bar app for the text you select. Select words anywhere on your Mac, press ⇧⌥Space, and your tools ring around them: translate, polish, summarize, explain, or a prompt of your own. What you look up stays beside you, so you meet it again.',
      hero: 'site/hero.mp4: the site demo, a sentence selected in an article and translated in the quick panel',
      idea: 'English is not my first language, and the same jobs came back every day: understand this, say that better, remember this word. In 2024 I built a set of bots on Poe for them, each one a prompt I wrote once: one for reading English, one for writing it, one for learning new words, and more after those. Most translation tools still worked the old way; an LLM could follow the sentence around a word. But each bot lived in its own chat, and what I learned was scattered across them. I wanted my prompts on any text, wherever I met it, and one place that keeps what I meet.',
      ideaMedia: 'the old Poe bots: a screenshot of the old Poe interface if one can be found, or a mock of it',
      sections: [
        { title: 'Every tool is an action',
          did: 'An action is a short prompt that tells Risee what to do with the text: translate, summarize, polish, explain, draft a reply, turn notes into an email. Your own action is written in one sentence. Each result shows the prompt it came from. It runs on whatever model you choose, with your own key.',
          why: 'It is the Poe bots, brought out of the chat: translating was only one of the jobs I kept doing with text, and each job is a prompt.',
          media: 'site/actions.mp4: the actions demo, picking actions over one selection' },
        { title: 'Two rings around your words',
          did: 'The quick panel opens at the cursor with the text already in it. Actions ride the inner ring around it, languages the outer. ⌥ and the arrows step along the open ring, Return picks the action and then runs the language, Esc steps back; or one click on each ring.',
          why: 'The choices sit around the selected text, so the eyes stay on it while choosing; the keys walk both rings the same way, so it can all be done without the mouse; and the rings follow the box, so they wrap one word or a whole paragraph alike.',
          media: 'site/rings.mp4: the three steps, select, ⇧⌥Space, pick and go' },
        { title: 'See which words match',
          did: 'Select any part of the original or the result, and the matching part lights up on the other side, for every action and language: which words became which, or exactly what a polish changed. One click keeps the pair, with a bookmark.',
          why: 'Risee does more than translate. Whatever an action does, a summary or a polish, an LLM can find which part of the result came from which part of the original, and seeing that is how you learn from it.',
          media: 'site/match.mp4: the highlight demo, both ways' },
        { title: 'The eyes: recall first',
          did: 'The eye panel floats at the edge of the screen with your latest words and phrases. Your own language is blurred, so you read the new one first and try to remember; hover to check. Dropped at a side, it folds into a pair of eyes and opens when you point at them.',
          why: 'Review should happen on the way, by meeting the words again, not as a task. An earlier daily review report showed that a handy tool and a light touch were what people needed.',
          media: 'site/eyes.mp4: the eye panel, blurred, then shown; site/dock.mp4: docked at the edge as a pair of eyes' },
        { title: 'Less, each time',
          did: 'Risee was built four times: an Electron prototype (March 2025), Swift (summer 2025), Electron again to try the rings (January 2026), and Swift again (December 2026), smaller, native, in the menu bar. The 2025 Swift version sent review cards on a schedule, and an early version wrote a story every day from the words just learned; both were cut, and the story became Lifeo. The Electron version had accounts and a server of its own; the new one dropped both. Now the code is public, and you bring your own key and choose your own model; your history stays on your Mac.',
          why: 'Using it showed that a handy tool and a light touch were what people needed, not one more thing to do. Swift again because it is smaller and native, and because rebuilding with AI had become easy; making it cross-platform was given up.',
          media: 'the versions side by side. The 2025 review cards are in GitHub/#ArchivedProj/Risee (ReviewScheduler, ReviewCardManager: cards on a schedule, with a notification); the March 2025 prototype is GitHub/#Unused/Risee_0. Showing them means building the old versions, so a mock may be simpler' },
      ],
      tryIt: 'Free. Download from the site, or brew install --cask c-hri-sw-u/risee/risee. Apple silicon, macOS 14 or later, your own API key.',
      info: [['Role', 'Design and development, solo'], ['Years', 'Spring 2025 – present'], ['Platform', 'macOS 14+, Apple silicon'], ['Status', 'Released, December 2026; updates itself'], ['Install', 'Download, or Homebrew'], ['Code', 'github.com/c-hri-sw-u/Risee, source-available (PolyForm Noncommercial)'], ['Site', 'gochris.work/Risee']],
    },
  },
  'lino-app': {
    origin: { kind: 'own', why: 'Its maker looked for what people still bring when agents do the work, and named it intent; a first canvas for it was built in 2024. A personal project from late 2025, a company from September 2026.' },
    made: 'Software: a desktop app with an AI agent that reads and edits the same canvas as the user. A first prototype in 2024; the current app from December 2025, about 3,000 commits.',
    handed: 'A released app (macOS; Windows in beta), run as a company from September 2026.',
    met: 'On a computer screen. Works anywhere.',
    need: 'Knowledge workers already kept notes, links and files, and already used chat agents. Lino puts both on one canvas the agent can read.',
    means: 'By late 2025, LLM agents could read and edit a workspace. The canvas, the shared memory and the app were built by Chris.',
    state: 'Shipped at the end of September 2026. Anyone can download it.',
  },
  'justjazz': {
    origin: { kind: 'own', why: 'Its maker cannot play an instrument; the music toys there were stacked loops and did not listen to the player.' },
    made: 'Software: a web page. Notes are made by rules; a small decision model chooses how the band answers and who solos next.',
    handed: 'A link that plays in a browser.',
    met: 'On a screen, played with a computer keyboard. Works anywhere.',
    need: 'People who cannot play an instrument. Music toys existed, but they stack loops and do not answer the player. Few products served the wish to play in a band without training.',
    means: 'Browser audio and small models existed in 2026. One person built it.',
    state: 'Published; anyone can play it at justjazz.gochris.work.',
    ask: ['Does the decision model run in the browser, or on a server?'],
  },
  'nightshift': {
    origin: { kind: 'own', why: 'Its maker wanted to touch the music that was already playing, not only skip it, without decks or a library of tracks.' },
    made: 'Software: a Mac app in the notch that takes the sound of another app (Spotify, Apple Music, a browser) through macOS audio taps and runs it through two decks.',
    handed: 'A free, open-source Mac app.',
    met: 'On a Mac, with the trackpad as the record. Works anywhere.',
    need: 'Listeners already streamed music and could only skip. DJ software existed but needed decks, software and a library of tracks.',
    means: 'macOS audio taps made it possible to take one app\'s sound. Mixing needs a song that is already playing, delayed by a minute.',
    state: 'Published; anyone can download it at nightshift.gochris.work.',
  },
  'bold': {
    origin: { kind: 'own', why: 'Its maker boulders, and wanted to keep each problem climbed, not a photo of it.' },
    made: 'Software: an iPhone app using computer vision and a library of 3D hold shapes. No hardware.',
    handed: 'An iPhone app, in progress.',
    met: 'On a phone, at a climbing wall: one photo of a problem, then the route kept and reviewed anywhere.',
    need: 'Boulderers already photographed problems, logged sends and shared beta, in existing apps that keep photos and notes.',
    means: 'In 2026, segmentation on a phone was routine; rebuilding a route in 3D from one photo needed research-level work.',
    state: 'Working: one photo to a 3D route, drawing beta, an offline log, stats and a poster. Not yet: reading a whole wall, accounts, sync.',
    ask: ['Can anyone install it yet (TestFlight, App Store)?'],
  },
  'space-self-log': {
    origin: { kind: 'thesis', why: 'Its maker\'s personal agent knew the inbox, the calendar and the files, and had never seen the kitchen. A master\'s thesis, Carnegie Mellon, spring 2026.' },
    made: 'Software that gives an existing personal agent (OpenClaw) sight, fed by an off-the-shelf iPhone worn on the chest. No hardware made.',
    handed: 'A working system, and a thesis with a two-week autoethnographic study: 157 hours of footage.',
    met: 'Worn on the body all day, at home and out; its notes read on a screen.',
    need: 'In early 2026, personal agents knew only what users typed. Nobody asked for an agent that watches them all day; the work asks what it would learn, and get wrong.',
    means: 'Vision-language models could describe a frame, and agent memory was plain text, so the two fit. Wearing a camera all day, and its privacy, were the hard conditions.',
    state: 'Ran for two weeks on its maker. Not available to others.',
    ask: ['Was the chest mount bought, or made?'],
  },
  'rethinking-rabbit-r1': {
    origin: { kind: 'course', why: 'Its maker liked Rabbit R1 for its wheel and button, and saw AI used only as ask, then answer. History and Future of Interaction Design, Carnegie Mellon, fall 2024.' },
    made: 'Interaction and interface design for an existing device, Rabbit R1 (screen, wheel, button, camera). No hardware made.',
    handed: 'A concept: an interaction model and two prototyped stories.',
    met: 'On a small device held in the hand and turned with a wheel, out in a city.',
    need: 'In 2024, AI devices worked as ask, then answer. The work proposes a conversation that offers what the user did not think to ask: a need users had not voiced.',
    means: 'The device existed. Memory across weeks, context from many channels and suggestions made unasked were not reliable in 2024.',
    state: 'Concept with prototyped stories.',
    ask: ['Are the two stories a clickable prototype, a video, or screens?'],
  },
  'playground-os': {
    origin: { kind: 'course', why: 'Alan Kay\'s 1972 drawing of two children learning with a Dynabook, set against screens made for consuming. History and Future of Interaction Design, Carnegie Mellon, fall 2024.' },
    made: 'An operating system concept, shown in a kitchen: an agent, programs snapped from blocks, a community layer over the counter. No hardware made.',
    handed: 'A concept.',
    met: 'In the kitchen, over the counter while cooking, through glasses or a headset; any device can open it.',
    need: 'A computer for making, not consuming, after Alan Kay\'s Dynabook. A stance on what computers are for, not a request from users.',
    means: 'In fall 2024, agents that build programs with a user, context from cameras in the home, and a shared layer over real places were not available. It needs a new operating system.',
    state: 'Concept only.',
    ask: ['What was made to show it: images, a video, a clickable prototype?'],
  },
  'aurora-house': {
    origin: { kind: 'competition', why: 'Solar Decathlon China 2021, with the Technical University of Denmark. The pandemic kept the Danish partners away, so their first design had to be adapted and built in China without them.' },
    made: 'Two prefabricated homes (80 and 60 m²) joined by a 35 m² courtyard under a bamboo roof, built from factory modules.',
    handed: 'A built house, put up on site in under 20 days, for Solar Decathlon China 2021 (held August 2022).',
    met: 'Walked through and lived in, at one site.',
    need: 'The competition brief: zero-energy homes. A need that already existed.',
    means: 'Prefabrication and solar power existed. AR overlays placed every facade tile on site.',
    state: 'Built; passed the 48-hour zero-energy test; Excellence Award.',
    ask: ['Is it still standing, and can people visit it?'],
  },
  'glance-t1': {
    origin: { kind: 'internship', why: 'An exploration of AI earphones during an internship at Glance, summer 2024.' },
    made: 'A physical product: an earphone case with a screen, and a magnetic dock that turns it into a desk robot. Form and interaction designed.',
    handed: 'A concept: renders and two iterations.',
    met: 'Carried in a pocket, held in the hand, set on a desk.',
    need: 'People already carried earphones and talked to assistants. A companion with a face on the case was a new proposal.',
    means: 'Small screens, earphones and voice assistants existed in 2024; no earphone case carried a screen and an assistant.',
    state: 'Concept; not built.',
    ask: ['Was a physical model made?'],
  },
  'banana-exoskeleton': {
    origin: { kind: 'course', why: 'Its maker\'s bananas kept going soft at the bottom of a backpack, and banana cases fit few bananas; the course had just taught compliant mechanisms. Computational Methods for Interactive Systems, Carnegie Mellon, spring 2025, two people.' },
    made: 'A 3D-printed case (PLA) with a compliant mechanism, designed parametrically from a dataset of 1,400 banana shapes.',
    handed: 'Three printed cases for the three most common banana shapes, and the design pipeline.',
    met: 'Held in the hand, carried in a bag.',
    need: 'Banana cases were already sold and fit few bananas. A small, real problem.',
    means: 'Everything existed: photo libraries, YOLO, Grasshopper, a 3D printer.',
    state: 'Printed and working.',
  },
  'hill-making': {
    origin: { why: 'A piled stone hill in a park near home was its maker\'s favourite place as a child; old garden owners used such hills to let out their feelings.' },
    made: 'A responsive space in a piled stone hill: stones with skin and pulse sensors on an Arduino, a small model that sorts four feelings, and generated images (TouchDesigner) and music (ChatGPT, Stable Audio).',
    handed: 'A spatial design of the hill, and a working sensing stone.',
    met: 'Touched and walked through, in the caves of one stone hill.',
    need: 'Nobody asked for a garden that reads feelings. The work asks how an old place for letting out feelings could answer them.',
    means: 'The sensors and generators were off the shelf in 2023. Reading feelings from skin and pulse is unreliable.',
    state: 'The stone worked; the hill is a design.',
    ask: ['Was it ever installed in a real hill, or shown as a model?', 'Was it for a course, a competition, or your own?'],
  },
  'piko': {
    origin: { kind: 'course', why: 'A team brief to build a sensing system around its users; the team chose a companion that stays on the body. Building User-Focused Sensing Systems, Carnegie Mellon, spring 2025.' },
    made: 'A wearable companion robot: a koala hand puppet over a 3D-printed skeleton, two small computers, a camera and motors; it talks to Gemini.',
    handed: 'A working team prototype.',
    met: 'Worn on the body or set on a desk; tapped and touched.',
    need: 'Phone overuse was a known problem. A companion that interrupts it with feelings is a proposal about companionship.',
    means: 'Small boards, cameras and the Gemini API existed. Wearing it every day was untested.',
    state: 'Working prototype, shown in class.',
  },
  'bread-reader': {
    origin: { kind: 'course', why: 'A studio about electronic waste: take discarded electronics apart, question planned obsolescence and make something new. Waste Machines, Carnegie Mellon School of Architecture, fall 2024.' },
    made: 'A machine from a discarded toaster and a ten-year-old scanner, with a sensor made of foil and wire, 3D-printed parts, and a program that reads the pores of bread as words.',
    handed: 'A working machine, shown at the end of the studio. Visitors took home their bread and its printed poem.',
    met: 'Used by hand: push the bread down, hear and take the poem.',
    need: 'None. Discursive design: it asks about electronic waste, and what everyday things could hold.',
    means: 'Old parts and the OpenAI API.',
    state: 'Built and working at the show.',
    ask: ['Does the machine still exist and work?'],
  },
  'vive-towers': {
    origin: { why: 'Unfinished towers across China, where buyers moved in without doors, water, power or gas.' },
    made: 'An architectural and urban proposal: structures hung between unfinished towers, grown where residents need them.',
    handed: 'Drawings of a proposal set in 2030.',
    met: 'Walked through and lived in, at one real estate of unfinished towers.',
    need: 'Residents of unfinished estates lived without water, power or gas: a real need. The proposal answers it with a city its people build themselves.',
    means: 'In 2022, self-growing structures, sensor-led planning and a city run as a DAO did not exist.',
    state: 'Proposal only.',
    ask: ['Was it for a course, a competition, or your own, and was it solo?'],
  },
};
