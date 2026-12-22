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
  'lifeo': {
    origin: { kind: 'own', why: 'About a year after moving to the US for school, its maker kept reaching for translation apps in daily life, and found that learning from life worked, with three gaps: translators did not read the context, and asking an AI assistant left no one place to keep what was learned and nothing to bring it back. A personal project, June 17 to 29, 2025.' },
    made: 'Interface design only, in Figma: an iOS app. A first version was designed, then dropped when iOS 26 was announced, and the app was designed again in its new visual language. No code.',
    handed: 'A design: screens for translating in context, and three pages, History, Review and Map.',
    met: 'On a phone, out in the city: at the airport, a restaurant, a plant shop, wherever a phrase is needed. Seen now only as screens.',
    need: 'People living in a language not their own, for a while or for years, already used translation apps and AI assistants every day. Translators missed the context; assistants mixed what was learned into everything else asked; nothing brought it back, so it faded within days.',
    means: 'In 2025, LLMs could translate to a stated context (language, place, topic, tone) and could write review material from what a user had met. iOS 26 and its new design language were announced in June 2025. Designed by one person in two weeks; never built.',
    state: 'A design concept. Not built; nothing to install.',
    ask: [
      'Review: the old page says AI writes a short story every day, in a genre you like, from the words you met lately (i+1, from Risee). Your project notes say AI finds what you have been interested in lately and serves illustrated cards about it. Which was it, or both?',
      'Is the Figma file still there? We have three screens (translate with context, the context sheet over the keyboard, the map). Can you export History, Review, and the first version from before iOS 26?',
      'On the translate screen there is a recording, a photo stack, a "System" chip and a magic wand. Does a photo or the place fill in the context by itself? What does the wand do?',
      'On the map: "Today · Find 1 more · Plants" and a week of ticks. Is that a daily goal to learn one more phrase about a topic?',
      'Why did it stay a design? Did Risee take over the need, or was it put aside for something else?',
      'Did Lifeo come from Risee\'s daily story (the Risee page says "The story idea became Lifeo"), or did both grow from the same need side by side?',
    ],
  },
  'lino-app': {
    // Sources (2026-12-18): Lino-lab git history (first commit 2025-11-27, ~4,960 commits), the public changelog
    // (website_minimal/src/data/changelog.json = lino.one/release-notes), lino.one (home, features, download, roadmap),
    // boulesis.one, the old pages (src/content/details/lino-app.md, lino.md), legacy/works.js, the Intent Engineering essay
    // (Medium, June 19, 2026). The Lino repo is private: nothing from it goes on the page unless it is also public or Chris clears it.
    origin: { kind: 'own', why: 'Began in fall 2024 as a course project at Carnegie Mellon (History and Future of Interaction Design, with Paul Pangaro). Starting from Vannevar Bush\'s Memex and its trails, its maker argued that knowledge is a web of concepts, content, contexts and associations, not a pile of notes, and designed, in a rough Figma prototype, reading in which a selected word becomes a card that AI fills in, linked to its source and to the cards around it: what a Memex would be in the age of AI. Nothing was built then. On November 27, 2025, its maker began the app, as "a whiteboard note-taking app" without AI: the canvas first, the AI agent from May 11, 2026. What made the start possible then: AI had become able enough at writing code to make the attempt (Chris 12-19; not for the page, which does not mention AI coding). Its maker is a visual thinker who had used many productivity tools before AI without finding one that fit; a canvas is a free, unconstrained space to think. The idea of intent came out of building Lino, not before it; in June 2026 its maker wrote it up as Intent Engineering: once agents can do the execution, what people still bring is their intent, so tools should make people better thinkers. The name first stood for LInk + NOte, later for Let INtent Out. A company, Boulesis, founded in July 2026, open for business from the end of September 2026; its maker alone, no partners or team.' },
    made: 'Software only: a desktop app (Electron, React, TypeScript), and from October 2026 the same canvas in a browser at app.lino.one. An infinite canvas of objects: Cards (a Concept Card carries a reusable name), Links, Images, Sketches, Sheets, Sparks (small interactive apps the agent builds) and Decks. One object can sit on several Canvases and inside other Cards; labeled connections join them. An AI agent, Lino AI, reads the same Canvas. What it makes new is made at once and waits in the Inbox to be placed; an edit to something the user wrote is held to the end of the reply, then applied (Auto, the default) or kept waiting for the user (Manual); all of it can be undone. A local SQLite database is the source of truth, synced through the cloud, with two-way sync to Markdown folders. Before 1.0 (July to September 2026) the agent was rebuilt from scratch on a much simpler frame, and the data engine replaced. Designed and built by one person. No hardware.',
    handed: 'A free download for macOS (Apple silicon; Intel Mac and Windows in beta) and the web app at app.lino.one, with paid plans for more AI. Version 1.0 on September 21, 2026; 1.2.6 on December 17, 2026. The code is private. Also, by its maker: the product site lino.one with its docs, release notes and roadmap; the company site boulesis.one; a public repository of community Skills (lino-skills).',
    met: 'On a computer screen, in the desktop app or a browser. On a Mac, Quick Entry (⌘⇧L) and a menu bar icon reach it from any app; a shared Canvas opens read-only in a browser; from December 2026 other AI apps (Claude, ChatGPT and others) can use a person\'s Lino through Connectors. Works anywhere.',
    need: 'By 2025, people kept notes, links and files in one set of apps and asked AI assistants in another, carrying context between them by copying and explaining again; notes apps tended to become piles of loose notes. Canvas and notes tools (Miro, Obsidian Canvas, Heptabase) and chat assistants were in daily use. Letting an LLM keep a person\'s own knowledge as linked pages became a public idea in April 2026, with Andrej Karpathy\'s LLM Wiki.',
    means: 'In fall 2024, an LLM could fill in a card about a term, but agents that work reliably inside a person\'s files were only beginning. By spring 2026, models with tool use could read and change a structured canvas. Through 2026 the common idea of an agent settled on a simple loop: give the model an environment, context and tools, and it does the rest (Claude Code and Codex matured, Hermes spread among developers, the open-source pi agent core caught on). The agent of Lino was rebuilt on that idea in summer 2026; its own design went into the context and tools (spending fewer tokens, making fewer mistakes) and into privacy, permissions and safety.',
    state: 'Released on September 21, 2026 (1.0) and updated about weekly since (1.2.6 on December 17, 2026). Anyone can download it or open it in a browser; a new account gets 7 days of Pro, then Free with limits or a paid plan (Go, Pro, Max). A public roadmap lists a mobile app (iOS first), co-editing and a skills marketplace as planned. Run by Boulesis.',
    page: {
      // Rewritten 2026-12-21 from Chris's notes in page-readings.ts. One example (the café, from Chris's essay The Intent Flywheel)
      // runs through the page, and each section ends on the question the next one answers. The feature tour stays on lino.one.
      // The rule in section 4 is from lino.one/docs/lino-ai/changes-review-undo. No commit counts, no AI coding, no prices.
      intro: 'Lino is an infinite canvas for your notes, pictures, links and sketches, with an AI agent built in. You lay things out and connect them however you like. The agent can see what’s on the canvas, so you can ask for help without explaining everything first. I started it as a class project in 2024. Now it’s an app anyone can download, and I run it as a company.',
      hero: 'The Lino window from the top of lino.one, playing its loop. The canvas is Standing Waves, a musician’s plan for a live show. The musician drags an old picture into the research group and types “Make the live visual for my show.” Lino AI reads the cards and pictures and makes a moving visual, which goes from the Inbox onto the canvas and plays. The still version is the first frame of the same loop. Light in B, dark in A.',
      idea: 'In 1945, Vannevar Bush imagined the Memex, a machine that would store everything you read and let you link one thing to another. In a class at Carnegie Mellon in 2024, I asked what a Memex would look like now that we have AI, and sketched one in Figma. Select a word while you read, and AI turns it into a card linked to your other cards. A year and a half later, Andrej Karpathy’s LLM Wiki got many people talking about letting AI build a web of notes like this. My sketch left me with a different question. Where would I put all those cards so that I could think with them?',
      ideaMedia: 'The 2024 sketch, redrawn from card.mp4. Select “Vannevar Bush” in the essay and a card opens. Select “Memex” in the card and a second one links to it.',
      sections: [
        { title: 'Room to think',
          did: 'I think in pictures. I’d tried a lot of productivity apps and never found one that felt right. What I wanted was a big empty surface where nothing had to go in order. So when I started building Lino in late 2025, I built the canvas first, with no AI in it. Say I’m planning a café. The floor plan goes in the middle. I sketch the way in from the door, write a note about the light, and put two photos beside it. One of those photos also belongs on another canvas, so I put it there too. It’s still one photo. I called anything I could reuse like this an artifact.',
          why: 'It shows the thinking that happens before anyone asks an AI anything, and the reader meets “artifact” after seeing why it needs a name. It leads to the next question. Everything I’d have to explain to an AI is already lying here. What if it could just look?',
          media: 'The café canvas being laid out by hand. The photo is then placed on a second canvas, and a caption edited on one changes on the other.' },
        { title: 'What’s missing here?',
          did: 'In a chat, I’d have to describe the floor plan, paste in my notes, and explain how they fit together before I could ask anything. On the canvas, I select the plan and the note about light and ask, “What will people see first when they walk in?” Lino AI makes a small scene I can look around in and puts it with the rest. Now I can see that the counter blocks the best view. I hadn’t known that was my question. I move the counter.',
          why: 'This is the heart of the page, the moment one person changes their mind. A chat box expects me to know what to ask. A canvas lets me start before I do. It leads to the next question. How does an agent look at a canvas?',
          media: 'Can be tried. Select things on the café canvas, ask, and the scene appears. Drag the counter and the view in the scene changes.' },
        { title: 'What the agent sees',
          did: 'My first agent grew more complicated every time I tried to make it better. The longer I worked on it, the more I believed in the opposite. Give the model a place to work, the right context and a few good tools, and let it keep working until the job is done. In the summer of 2026 I took the agent apart and built it again that way. The design moved into small decisions, like what it sees first. If I handed it every word on the canvas, it would be slow and expensive. So at first it only gets a list of what’s there and where each thing sits. Then it opens the two or three it needs.',
          why: 'One round of the café question is enough to explain an agent to someone who has never built one, and it shows where the designing happens. It leads to the next question. If it can open my cards, what is it allowed to change?',
          media: 'The same question from the agent’s side. The canvas turns into names and positions, two cards open, the answer is made, and it looks again. One loop, no code.' },
        { title: 'Whose words are these?',
          did: 'Lino AI can write as many new cards as it likes. They wait in the Inbox until I decide where they go. It can also rewrite its own cards. A card I wrote is different. That edit is held until the end of the reply, where I can see exactly what would change, and I can have it wait until I say yes.',
          why: 'The rule depends on who wrote the card, and that is easier to understand than a list of permissions. The reason for it should be in Chris’s words (question 3). It leads to the last section. Having to decide what was mine made me ask what I was bringing in the first place.',
          media: 'Can be tried. One reply makes two new cards and edits one of mine. The new cards land in the Inbox, and the edit waits with its before and after. Take it or leave it.' },
        { title: 'Let INtent Out',
          did: 'Lino used to be short for LInk + NOte. That was the app I set out to make. Somewhere along the way I noticed that the agent could do more and more of the work, and what it kept needing from me was the same thing. What did I want, and why? I rarely knew at the start. With the café, I only found out after I’d moved the counter. I wrote about this in June 2026 and called it Intent Engineering. The name Lino stayed, and what it stands for changed. Let INtent Out.',
          why: 'Intent comes last because I found it last. The older page opened with it, and the reader had to accept a theory before seeing anyone use it. The last line should be something true about using Lino every day (question 4).',
          media: 'The café canvas once more, all of it, with the counter in its new place. The letters of LInk + NOte move and become Let INtent Out.' },
      ],
      tryIt: 'Lino is free to download for Mac, with a beta for Windows, and it also runs in the browser. Links to lino.one and to the essay Intent Engineering.',
      info: [['Role', 'Founder. Product, design and engineering, solo'], ['Years', '2024 sketch, 2025 – now'], ['Platform', 'macOS, web, Windows (beta)'], ['Status', 'Released September 2026'], ['Company', 'Boulesis, founded July 2026'], ['Began in', 'History and Future of Interaction Design, Carnegie Mellon University, with Paul Pangaro'], ['Writing', 'Intent Engineering'], ['Site', 'lino.one']],
      ask: [
        'The page follows one canvas from start to finish. I used the café from your essay The Intent Flywheel. Is there a real canvas of yours where moving things around changed your mind? If so, which one?',
        'What made you take the first agent apart? Section 3 says it grew more complicated each time you improved it, which is my guess. Is there one mistake it kept making, or one day you remember?',
        'New cards from Lino AI are made right away and wait in the Inbox. A card you wrote is only changed at the end of the reply, and in Manual it waits for you. Why did you draw the line at who wrote it?',
        'What do you use Lino for yourself, most days? It could be the last line of the page.',
      ],
    },
  },
  'justjazz': {
    // From the code (GitHub/JustJazz, its README and commit log), the site (justjazz.gochris.work), and Chris's answers, December 18, 2026.
    origin: { kind: 'own', why: 'In May 2026, its maker, who hardly plays an instrument and cannot read music, spent four nights in New Orleans jazz bars and came to love jazz for its live improvising and how the players fit together. On December 15, 2026 its maker wrote down the idea: a band already playing that a visitor steps into, and that listens and answers.' },
    made: 'Software only: one web page in plain JavaScript, sound by Web Audio, everything drawn by code in crayon after the instruments of early cartoons. Rules make every note, from what its maker learned of how jazz is improvised; a small decision model only chooses how to answer a phrase and who solos next. No hardware.',
    handed: 'A free web page with nothing to install, and its code on GitHub (source-available, PolyForm Noncommercial).',
    met: 'In a browser, played with the keyboard, the mouse or touch; the band plays on its own when nobody does. Works anywhere.',
    need: 'People who liked jazz but could not play had no way to feel what improvising with a band is like. Its maker set out to make whatever such a person presses sound good and always be taken up, and to let their playing and applause change where the tune goes.',
    means: 'In 2026 OpenRouter served small decision models that pick from a list cheaply and in a fraction of a second, fast enough to answer a player at any moment. The page asks one through a Cloudflare Worker; if it is late, rules choose. One person built it in two days, December 15 and 16, 2026, with AI writing the code, much of the time spent learning jazz.',
    state: 'Published in December 2026 at justjazz.gochris.work, with the model live. Players said they felt like great musicians on the spot.',
    page: {
      // Draft for Chris to review. Sections follow the task Chris set: anything you press sounds good, it is always
      // taken up, and what you do (even clapping) changes the rest of the tune; then the model, then the look.
      intro: 'A jazz quartet plays in the browser, and one of the instruments is yours. Press any key: the band listens, makes room, and answers with your own phrase, changed. Anyone can sit in on a jazz show and feel the fun of improvising.',
      hero: 'live: the stage, brought over from stage.js, crayon.js and light.js, the band playing a tune with a scripted visitor on the trumpet, the window and its street at the side; follows A (night) and B (day). Second, the line under the band (talk.js) filling in as the scripted phrase is answered',
      idea: 'In May I went to New Orleans and spent four nights in a row in jazz bars. I came home loving jazz. Its soul, to me, is the live show: the improvising, and how the players fit together without a word. I hardly play an instrument and cannot read music. I wanted someone like me to feel the magic: whatever you press sounds good, the band always takes it up, and what you play, even your applause, changes where the tune goes next. I built it in two days, and spent most of them learning how jazz players improvise and play together, until I understood the trick of it, and then put that into the band.',
      ideaMedia: 'concept, in crayon: a phrase passing from one instrument to the next and coming back changed',
      sections: [
        { title: 'Drawn like an old cartoon',
          did: 'One of the first things I settled: everything is drawn by code in one crayon line, four instruments and no players, swaying and stretching with what they play.',
          why: 'To take the expertise and the complexity out of music. Early cartoons like Tom and Jerry and Mickey Mouse came to mind at once, with their exaggerated instruments.',
          media: 'small, live: the four instruments alone from stage.js, each playing a phrase in its own colour' },
        { title: 'Any key sounds good',
          did: 'Every chord has a scale of seven notes that sit well over it, four of them the chord itself. A key is a place in the scale of the chord sounding now, not a fixed note: its name changes with the chords, chord tones solid. Shift gives a note a little off; held, the piano moves to a nearby chord it belongs to.',
          media: 'live and playable: a piano octave over the eighteen keys, lines from each key to the note it plays on this chord, moving as the chords change' },
        { title: 'Always taken up',
          did: 'Stop for most of a beat, and the phrase is over. The band answers it in one of fourteen ways (I brainstormed them with AI).',
          media: 'four-up, all moving: four of the answers, played by the real band' },
        { title: 'A model that only chooses',
          did: 'Rules write every note; a small decision model only chooses which answer, and who solos next. It reads a slip of plain words written a quarter beat after the phrase, gives each fitting answer a weight, and has a second and a half; if late, the rules pick. Six models compared; the quick one that chose well kept.',
          media: 'live: the four steps in order (you stop, the band writes, the model picks, the rules write the notes), the real slip, the weights, the halo flying to the pick, and a clock of the time it has' },
        { title: 'You change the tune',
          did: 'A tune is chords round and round: head, solos, head. The head is made from a few notes played while the band comes in; an ornament leaves it going; a note at the end of a phrase turns the next two bars towards it; your lines come back in the solos and the last head. Applause brings a line back.',
          media: 'live: the map of one tune (intro, head, solos by player, head), a playhead moving through it, and the bars where your notes are heard marked in your colour' },
        { title: 'How it got better',
          did: 'From the first playable version on December 15 to the last change on the 16th, each round put a piece of jazz into the band: a head of its own, applause that steers, a breathing trumpet in a room, balance, solos that finish what they say, swing that follows the tempo, ornaments, notes that turn the next bars.',
          media: 'a timeline of the two days from the commits, each step with the piece of jazz it put in' },
        { title: 'Design details',
          did: 'The marks on the line each mean one thing: your notes solid, the band\'s own playing thin, a note played off crooked, a halo on what the model chose, a heart on what you clapped for, what the band made of them hollow with a dotted thread back; the light behind whoever has the floor. A window on the street where more people stop the better the band plays: in New Orleans bands play by the window and drew Chris in; passers-by are a reward; the window gives the page depth and says you are inside. When nobody plays: already playing when it opens, no start screen; left alone it plays all evening; the cup makes it background music, and the room calms too (keys put away, lamps low, no applause, longer tunes, the piano leading into the next).',
          media: 'live: the line under the band, larger, and the window alone' },
      ],
      tryIt: 'Open justjazz.gochris.work and press any key. Free, nothing to install; keyboard, mouse or touch. Add ?tune=blues to the address to begin with a blues.',
      info: [['Role', 'Design and development, solo'], ['Year', 'December 2026, in two days'], ['Platform', 'Web, desktop and phone'], ['Status', 'Live'], ['Made with', 'Web Audio, Canvas, a decision model on OpenRouter behind a Cloudflare Worker'], ['Code', 'github.com/c-hri-sw-u/JustJazz, source-available (PolyForm Noncommercial)'], ['Site', 'justjazz.gochris.work']],
    },
  },
  'nightshift': {
    // From the code (GitHub/Nightshift), the site (Nightshift-website, nightshift.gochris.work), the releases, and Chris's answers, December 18, 2026.
    origin: { kind: 'own', why: 'In December 2026, its maker, long curious about what DJs do, watched the film Club Kid, where a ten-year-old with a love of music becomes a DJ named Nightshift. DJing seemed within reach, but DJ software was hard to get into and wanted a library of its own, while the music was already in the player.' },
    made: 'Software only: a macOS app in Swift, built in about ten days in December 2026. It takes one app\'s sound through a Core Audio process tap and plays it through two decks in the notch. It began as a scratch tool; two days later MIX, two decks a minute behind the player, became the default. Also a website where the decks can be played in a browser. No hardware.',
    handed: 'A free, signed and notarized Mac app that updates itself, open source (GPL 3.0), released on GitHub and through a Homebrew tap; and a website to try the decks in a browser.',
    met: 'On a Mac\'s screen, in the notch, over whatever app is playing; played with the trackpad and the keyboard. Works anywhere.',
    need: 'Listeners already streamed music in players that play one song after another, and could only choose and skip. DJ software asked for a controller and a library of tracks. Few listeners asked to mix what they streamed. Made for its maker, at work, and for friends, at parties.',
    means: 'macOS 14.2 (2023) added process taps, so one app\'s sound could be taken without a virtual sound card. A player hands over one song at a time, so the decks play a minute behind it. One person built it, with AI writing most of the code.',
    state: 'Released in December 2026 (0.2.0 on December 9, 0.4.0 with a new look and 0.4.1 with light on the covers on December 22): anyone with macOS 14.2 or later can install it, or try the decks in a browser. In use by its maker, at work and at parties.',
    page: {
      // Order: the two design decisions first (the trackpad, the notch), then how it works (the borrowed sound, the minute behind).
      // Sections follow the site (nightshift.gochris.work: Scratch, Mix, Loop, Cue, then "the rest of the booth") and the code,
      // with the turn from a scratch tool to a mixer told in one line of A minute behind. The whys are Chris's answers of December 18, 2026.
      intro: 'A Mac app that puts two DJ decks in the notch, for whatever is already playing. Pick an app that is playing, Spotify, Apple Music, YouTube in a browser, and its sound goes through the decks: scratch it, loop it, and mix one song into the next. The decks play a minute behind the player, and that minute is the time to mix.',
      hero: 'code replica of the Mac screen as on the site: a player playing in the corner, the pointer rests on the notch, the decks drop down, Deck B brings in the next song and the crossfader slides over. Drawn after the app\'s ConsoleView and Skin (since 0.3.0: black blasted metal, one white light, letters in pixels, orange only for a song about to end)',
      idea: 'I had long been curious about what DJs do. Then I watched Club Kid, where a ten-year-old boy, with nothing but a love of music, becomes a DJ and picks the name Nightshift. DJing was not as far out of reach as I had thought, and I wanted to try it myself. But professional DJ software is hard for most people to get into, and it wants music of its own, a library of tracks bought for it. Most of us already have our music, in the player we use every day, where all we can do is choose and skip. A DJ gets to touch it: hold the record, repeat the good part, run one song into the next. I wanted the decks where the music already was: something to play with while I work, and to bring out when friends come over.',
      ideaMedia: 'screenshots, not drawn: a still from Club Kid (2026), the ten-year-old at the decks with headphones on, being shown the controller (public/media/works/nightshift/clubkid.jpg, from Chris; letterboxed, crop the black bars; caption: Club Kid, A24); Jeff Mills at the turntables, 2007 (public/media/works/nightshift/jeff-mills.jpg; photo Angie Schwendemann, CC BY-SA 2.0, Wikimedia Commons: Jeff_Mills_2.jpg); then professional DJ software, its dense decks and the library of tracks it asks for: Mixxx 2.3.0 (public/media/works/nightshift/mixxx.png; Mixxx contributors, GPL, Wikimedia Commons: Mixxx_2.3.0_screenshot.png), beside the player most of us already use. To be found or captured; credited in a caption',
      sections: [
        { title: 'The trackpad is the record',
          did: 'Rest two fingers on the trackpad over a record and it stops; swipe and it scratches; lift them and the motor brings it back to speed. The other hand is on the keys: hold D or → to cut the crossfader, counted in sound so one press is just past the next cut-in; O to loop, Y to sync, B to backspin, 1–8 for cues. Slip keeps time underneath, so the song comes back where it would have been.',
          why: 'Two fingers on a trackpad feel like a hand on a record, and every MacBook has one: no controller to buy. One hand scratches, the other cuts, as on a real deck.',
          media: 'two photos side by side, real and close: two fingers resting on a MacBook trackpad, and a hand on a record on a DJ turntable, the same gesture. Found photos first; generated with AI if none fit' },
        { title: 'Out of the notch',
          did: 'The console lives in the notch: rest the pointer on it and the decks drop down; move away and they tuck back in, unless pinned. While capturing, the notch grows a little: on the left the menu bar icon\'s record, turning as the deck you hear does, with the song\'s cover; on the right a level, the countdown while MIX waits, or ❚❚ while the player is paused. A Mac without a notch gets a drawn island in the same place.',
          why: 'Closed, the notch still shows what is going on: what is playing, and how long until the deck comes in. And it is always there, to play a little at any moment.',
          media: 'a series of states, phone-screen style, replicated from NotchPanel: the bare notch, the island while capturing (record turning, level), the countdown while MIX builds, the console open. docs/mockups/all-states.png in the app\'s repo is the reference' },
        { title: 'It borrows one app\'s sound',
          did: 'Choose the app that is playing, and macOS hands its sound to Nightshift and mutes the original. The last four minutes stay in memory, never saved or sent, and go out through two decks and a mixer. Pause the player and the decks pause with it. Nothing to install besides the app: no virtual sound card, no new player.',
          why: 'The music stays where it already is, in the player and the library people already have. macOS 14.2 had just made one app\'s sound something an app could take.',
          media: 'concept figure, live: the player\'s sound leaving its icon in the Dock, bending into the notch instead of the speaker, filling a four-minute strip, and coming out of the decks. The how-it-works steps (Play, Tap, Hold, Mix) as labels' },
        { title: 'A minute behind',
          did: 'Nightshift began, on December 7, as a scratch tool; two days later MIX became where it starts, once I learned that mixing, one song into the next, is the core of a DJ\'s work. In MIX the decks play a minute behind the player. When the player moves on, the next song waits on the other deck at its first beat, while the first still has its last minute to go. The decks take turns, each stops at the end of its own song, and if nothing is mixed the next deck starts by itself (Auto hand-off). Since the future is already in memory, the waveforms show the next three seconds, and each song\'s tempo is known for SYNC, loops and echo on the beat. While the first minute builds up, a needle drops, and a warm-up beat plays at the song\'s tempo.',
          why: 'A player hands over one song at a time, and a mix needs two. Hearing the music late is the only way to have the end of one song and the start of the next in hand at once. The minute in memory is also what lets a deck run faster than the player, to change its speed and line up the beats.',
          media: 'interactive timeline, after the README\'s: the player going from song 1 to song 2 at 2:45, Deck A a minute behind until 3:45, Deck B in at 3:15, the overlap shaded. Under it, a replica of the mixer\'s two waveforms scrolling past a fixed playhead, ticks lining up when SYNC lights' },
      ],
      tryIt: 'Free. Try the decks in a browser at nightshift.gochris.work, with a tour of a first mix: the app needs a permission and a song playing before anything shows, and most people have never touched a DJ deck. On a Mac: download from GitHub, or brew install --cask c-hri-sw-u/nightshift/nightshift. macOS 14.2 or later; turn off the player\'s own crossfade.',
      info: [['Role', 'Design and development, solo'], ['Years', 'December 2026 – now'], ['Platform', 'macOS 14.2+; the decks also in a browser'], ['Status', 'Released, December 2026 (0.4.1); updates itself'], ['Install', 'Download, or Homebrew'], ['Made with', 'Swift, SwiftUI, Core Audio'], ['Code', 'github.com/c-hri-sw-u/Nightshift, open source (GPL 3.0)'], ['Site', 'nightshift.gochris.work']],
    },
  },
  'bold': {
    // From the code (GitHub/BOLD, private), its docs, the site (BOLD-website, bold.gochris.work) and Chris's answers,
    // December 19, 2026. The details (the fitting numbers, the planned server) live in the outline below.
    origin: { kind: 'own', why: 'Its maker boulders, is learning to set, and kept problems as photos in the camera roll until the gym reset them. A 2025 attempt with conventional computer vision stalled at segmentation; restarted in December 2026, now that an agent can try one way after another.' },
    made: 'Software only: an iPhone app in SwiftUI, with the 3D wall in three.js. It finds holds by colour on the phone and builds the route from a library of 33 hold shapes. A fitting program and small-model tests run beside it on a computer. Built solo, with AI coding tools.',
    handed: 'Nothing released yet: the app, in a private repository, and a website that says "Coming to iPhone".',
    met: 'On an iPhone: one photo at the gym, the holds fixed with a finger, then the route in 3D anywhere. Offline; data stays on the phone.',
    need: 'Boulderers already photographed problems, and gyms reset them every few weeks. The angle of the wall changes a route a great deal, and a photo does not keep it.',
    means: 'In 2026, a phone could find colour regions offline but not separate touching holds; large segmentation models needed a GPU. A small model could name a hold\'s shape group but not the exact shape. Depth from one photo is a guess.',
    state: 'In progress: works in the simulator, not yet tried at the gym, nothing to install. The server that refines routes is planned, not built.',
    page: {
      // Sections follow the site (bold.gochris.work) where the code agrees; the code wins where it does not.
      // What the site shows but the code lacks (the refining agent, the AI connection) is written as the plan.
      intro: 'An iPhone app for boulderers, in progress. Recording a problem takes one photo at the wall; it comes back as a 3D wall, to keep after the gym resets it and to study the way a setter would.',
      hero: 'the real 3D wall from the app (ios/BOLD/Web, three.js) with the first wall\'s yellow route, turning slowly, grey wall and coloured holds, start and top taped; beside it the same route as a greyed photo with the marker drawn along its holds',
      idea: 'I boulder and I am learning to set. The best lessons in setting are the problems on the wall, and each one lasts a few weeks before the gym resets it. What I kept was a photo in my camera roll: flat, from one side, with the angle of the wall gone, and the angle changes a route a great deal. I wanted recording a problem to be easy enough to do for every one I climb, and what I keep to be the problem itself, in 3D, to study hold by hold.',
      ideaMedia: 'a phone photo of a problem turning into the same problem in 3D: the photo greys, marker lines trace the route\'s holds, then the wall tilts to its real angle',
      sections: [
        // The skeleton is what climbers want: recording that is easy (1), a problem kept as it was set (2),
        // a faster way to learn setting (3), climbing that adds up (4). Under each: the journey in the app, then how it works.
        { title: 'Marker over grey',
          did: 'What is real stays grey: the holds, the wall. What I add is marker: the route, the beta, a send. The climber is in ink, and the type is round and heavy on a lime shadow.',
          why: 'I tried hand-drawn art, glass buttons and realistic photos, and side by side they did not belong together. Marker over grey did.',
          media: 'the look in three parts, from the site: grey holds with marker, four climbers in ink with marker swipes, Climb. Keep it. on a lime shadow' },
        { title: 'For climbing route collectors',
          did: 'After a send, one photo from the mat. The camera checks three things first: the whole route is in, the phone is upright, there is light. I tap one hold, and the phone finds every other hold of its colour, offline, in a few seconds. A few strokes fix what it got wrong: paint across pieces to make them one hold, draw a dashed loop to cut one out of a merged pair, erase what is not a hold. I set the height and the angle, and the rough 3D route is there at once. Later, as planned, an agent on a server rebuilds it hold by hold, and asks for a photo from the side when it cannot tell; its parts run as experiments, and the server is not built yet.',
          why: 'If recording is a chore, it does not happen for every problem, so up to the rough route it all runs on the phone, without signal, and I only answer what colour gets wrong: two holds that touch come out as one, a shadow splits one into three. My first try, in summer 2025, was conventional computer vision, FastSAM and k-means colours; it broke with another phone, other light, another gym. A fixed pipeline has one way to see a hold; an agent can try another way, check it against the photo, and try again. In my tests a small model named the right kind of hold 19 times in 24 but the exact shape only 11, so it names the kind, a program fits shapes from a library of hold shapes, and a short list kept the right one 22 times in 24.',
          media: 'code replica of the pick screen (AddPage), on a real photo of the first wall: the three camera checks turn green, a tap lights the yellow holds, a paint stroke joins two pieces, a dashed loop cuts a hold out, the rough 3D appears. Then, smaller: the 2025 output from the archived branch (real FastSAM masks, k-means groups) beside one hold with its candidate shapes ranked' },
        { title: 'Record the routes, recall your sessions',
          did: 'Each route is a 3D wall at its real angle, the holds at their real size, start and top marked with tape in the grade\'s colour, as in the gym. It keeps the gym, the area, who set it, the colour and the day. I can turn it and look from the side, long after the wall is stripped.',
          why: 'The gym resets every few weeks. The route stays here after the wall is stripped, with every session I spent on it.',
          media: 'three app screenshots in the iPhone frame: the route in 3D, its details (grade, gym, area, setter, colours, added, sent, holds), its sessions as a timeline' },
        { title: 'Read it like a setter',
          did: 'Tap a hold and see which shape it is, picked from the library, or choose another. Then draw the beta on the wall: a pen stroke is dropped onto the real surface and stored in wall coordinates; an arrow holds on to two holds and arches off the wall, like the path of a move; a note pins to one point and always faces you.',
          why: 'A setter builds a problem from holds and the moves between them, so that is how I want to study one. Holds are named by their visible shape, never by grip, so the same shape is a pocket when small and a jug when large. Beta belongs on the holds: drawn over a photo, it no longer lines up once the view turns.',
          media: 'the app\'s real 3D wall: a hold tapped, its shape choices below; then an arrow between two holds and a note, the view turning while the marks stay on the surface' },
        { title: 'Climbing that adds up',
          did: 'Over the year the sends add up. Stats shows how often I really climb, which grades I climb most, and how far the next grade is. Each send also becomes a card to share.',
          why: 'Every send is a step to the next grade, and worth showing.',
          media: 'four screenshots in the iPhone frame: two of Stats (the year, the grades), then the card to share, in 3D and on the photo' },
        { title: 'Ask your own AI about your climbing',
          did: 'BOLD connected once to the assistant I already use, read only over MCP, so I can ask there about my routes, holds, grades, sessions and notes.',
          why: 'My climbing stays in BOLD; the thinking happens in the app I choose.',
          media: 'a loop: what BOLD keeps, an arrow over MCP, and a chat where a question about slopers is answered from 14 routes, naming Yellow V4 with its note' },
      ],
      info: [['Role', 'Design and development, solo'], ['Years', 'December 2026 – now'], ['Platform', 'iPhone, iOS 18+; foldables too'], ['Status', 'In progress; not yet installable'], ['Planned', 'An agent on a server that refines each route; a read-only connection to your own AI over MCP'], ['Made with', 'SwiftUI, three.js, Node, Python'], ['Code', 'Private'], ['Site', 'bold.gochris.work']],
    },
  },
  'space-self-log': {
    // Sources: the thesis drafts and the defense script (~/Documents/#CMU/26Spring/thesis, script.pdf, May 2026), the
    // repo (GitHub/SpaceSelfLog), and the current one-line-a-screen page (src/content/details/space-self-log.md).
    // Also named SpaceSelfLog; Witness is its name now.
    origin: { kind: 'thesis', why: 'Master\'s thesis, Master of Advanced Architectural Design, Carnegie Mellon, spring 2026, done alone. Personal agents like OpenClaw took off that year; they came to know you bit by bit as you chatted with them, but only your digital life: what you typed, the inbox, the calendar, the files. Its maker asked what such an agent would learn if it could see.' },
    made: 'Software that gives an existing agent (OpenClaw) sight. An off-the-shelf iPhone 13 on a neck mount, worn on the chest, runs a capture app written in Swift: motion and sound decide when to take a frame. A server in Python has a vision model write a note per scene, folds the notes into a daily log, insights and a profile, all plain markdown the agent reads. The agent recalls on demand, and speaks first on a schedule. No hardware made.',
    handed: 'A working system with monitor pages; a thesis and its defense; a three-week study (one of calibration, two of autoethnography): 157 hours of footage, March 22 to April 30, 2026. A photo wall, room heatmaps, a manga it drew of its maker\'s life.',
    met: 'Worn all day, at home and out; its notes read in chat with the agent.',
    need: 'Agents personalized from half a life. Nobody asked for an agent that watches them; the work asks what it would learn, and get wrong.',
    means: 'In 2026 vision models could turn a frame into a few sentences, and OpenClaw\'s memory was plain text, so the two fit without changing the agent. Hard conditions: wearing a camera all day, the people around, and a model that finds meaning everywhere.',
    state: 'Ran for weeks on its maker; a research prototype, not available to others. A video is on YouTube.',
    // Answers (2026-12-19): the old materials are not good-looking enough; an academic work, so clean and clear is
    // enough. Advisor and committee: Jeremy Ficca, Paul Pangaro. Code private: no new algorithm or framework, mostly a
    // pipeline; some monitor pages were for recording the research. Real data to keep: the floor-plan heatmap; the
    // manga is decoration. The preview video (visualization/preview_<day>.mp4: frames blurred in code, the plan with
    // the room lit, the log entry) is fine, only a little dull.
    ask: ['Of Jeremy Ficca and Paul Pangaro, who was the advisor, and who on the committee?'],
    page: {
      // Clean and clear, as an academic work: few colours, real data, no posters. Every figure states one principle.
      // Every figure carries small line icons in one style (1.3 stroke, round joins, like the walker and the speech bubble
      // of the capture figure): Chris, 2026-12-19.
      intro: 'Witness lets a personal AI agent see the physical world. An iPhone on my chest took frames through the day, and the agent learned my habits from them, rightly and wrongly. My master\'s thesis at Carnegie Mellon, spring 2026, built and lived with alone.',
      hero: 'Code: one real log entry replayed, cleaner than the preview video: the blurred frames of a moment, the note the model wrote (activity, place, objects, alone or not), and the floor plan with that room lit; a few entries of one day in turn, on a timeline. Principle: it saw what I saw, then decided what it meant.',
      idea: 'Agents like OpenClaw came to know you bit by bit as you chatted with them, yet all they knew was your digital life. Their memory was plain markdown they read before acting, and vision models could now turn a frame into a few sentences. So sight could be added without changing the agent.',
      ideaMedia: 'Code: the agent\'s files (SOUL.md, USER.md, MEMORY.md, memory/) with a new one written by what it sees. Principle: memory is text, so anything that writes text can teach it.',
      sections: [
        { title: 'An iPhone on my chest',
          did: 'An off-the-shelf iPhone 13 on a neck mount, running a capture app I wrote in Swift. I wore it on my head first; on my chest it saw a little less, and I forgot it was there.',
          why: 'If you notice the device, you do not live as usual.',
          media: 'the device photos (device-side, device-front, cut out)' },
        { title: 'It looks again when something changes',
          did: 'Motion and sound decide when to take a frame: every twelve seconds at a still desk, every two when I stand or someone speaks, then easing back. Of each scene it keeps only the sharp, different frames.',
          why: 'All day, every frame would be too much to send and to read.',
          media: 'Code: motion and sound over time, and the frames taken, dense where they rise. Principle: attention follows change.' },
        { title: 'Thousands of frames become one page',
          did: 'A vision model writes a note for each scene; through the day notes fold into insights, and every so often into a profile. The agent reads them at the start of each chat, searches them when asked, and on a schedule speaks first.',
          why: 'To compress is to understand: what matters, not everything.',
          media: 'Code: the four tiers, frames to notes to insights to a profile, counts shrinking at each step; one real line followed up. Clean, not the old five-layer poster.' },
        { title: 'Where my life happens',
          did: 'Three weeks: 157 hours of footage, March 22 to April 30, 2026. Mapped on the plan of my apartment: mostly the desk, then the kitchen; the dining table and living room nearly empty.',
          why: 'Trained as an architect, I had never had this map: a home as lived in, not as drawn.',
          media: 'the floor-plan heatmap, redrawn cleanly from its data; the preview video as the real output' },
        { title: 'Right, and just as sure when wrong',
          did: 'It noticed what I never said: my drink follows my work, my coffee goes cold, a late-night loop to the kitchen. Once, back from hours away, it asked if I had been climbing; it was right. Another day it told me I was cleaning the refrigerator coils; I was reorganizing the fridge, and the mistake entered my profile with a count.',
          why: 'Vision models mistake things, and are built to find meaning, so every moment gets one.',
          media: 'Code: the two messages as they arrived, and the profile line the wrong one became' },
        { title: 'What living with it taught me',
          did: 'Treat what it sees as a guess; trace every belief to its frames; correct it by talking; remember what it said; make off obvious.',
          why: 'Seeing was the easy part. The hard part is deciding which moments matter to you.',
          media: 'none, or the manga at the end as an aside' },
      ],
      info: [['Role', 'Research, system design and engineering, solo'], ['Thesis', 'Master of Advanced Architectural Design, Carnegie Mellon University'], ['Advisors', 'Jeremy Ficca, Paul Pangaro'], ['Year', 'Spring 2026'], ['Method', 'Research through design: a week of calibration, two weeks of autoethnography'], ['Built with', 'Swift, Python, OpenClaw, vision models via OpenRouter'], ['Code', 'Private'], ['Video', 'https://www.youtube.com/watch?v=NEK2SAGsXAc']],
      // Process: the device from the front, the capture monitor and the server monitor (built to watch and tune it).
      // Out, as Chris asked (2026-12-19): the photo wall and the manga.
    },
  },

  'rethinking-rabbit-r1': {
    // Sources: the current detail page (src/content/details/rethinking-rabbit-r1.md), legacy/works.js, the old images, and the
    // Figma file YsZ5FjZWKdmdTpIgsEyiEF ("Prototype Final Project - Rethink Rabbit R1"): Rationale (207 slides at 1920×1080),
    // Scenario1 (learn Japanese before a trip, 38 frames) and Scenario2 (explore Tokyo, 29 frames), both clickable prototypes at
    // 1280×720, and Design (the R1's boot, lock and home screens, settings). Chris keeps from the current page: the wheel opener
    // (the UI rebuilt in code), the ask-answer paradigm, and the to-scale size drawing (December 19, 2026).
    // The Rationale page holds three decks: the plan (November 4, 2024), a check-in (November 13) and the final presentation
    // (December 2). Prior art there: Kay's "wheels for the mind" (from his Quora answer), the conversation model by Dubberly Design
    // Office and Paul Pangaro after Pask, Pangaro on Pask's Musicolour (1950s), and Walkcast. The over-reliance argument cites recent
    // research; check the sources on the slide before quoting. Its last slides are Future Steps: trust, privacy, human control.
    origin: { kind: 'course', why: 'Its maker liked Rabbit R1 for its wheel and button, and saw AI used only as ask, then answer. History and Future of Interaction Design, Carnegie Mellon, fall 2024: the course\'s final project, after the Playground OS sprint, though about the same size, two to three weeks. Done alone.' },
    // Input, Memorize, Stimulate: its maker's own summary, inspired by Pask's Conversation Theory (Chris).
    made: 'Interaction and interface design for an existing device, Rabbit R1 (screen, wheel, button, camera). No hardware made.',
    handed: 'A concept: an interaction model and two prototyped stories.',
    met: 'On a small device held in the hand and turned with a wheel, out in a city.',
    need: 'In 2024, AI devices worked as ask, then answer. The work proposes a conversation that offers what the user did not think to ask: a need users had not voiced.',
    means: 'The device existed. Memory across weeks, context from many channels and suggestions made unasked were not reliable in 2024.',
    state: 'Concept with prototyped stories.',
    page: {
      // December 19, 2026. Chris keeps from the current page: the wheel opener, the ask-answer paradigm, the size drawing; the rest is
      // left to this page (kept: Rabbit's plans keynote, the R1 anatomy, Pask's model, the loop, Tokyo). No Future Steps section (Chris).
      // Process Visualization and the Memory Switch were ahead of their time, not common ground in 2024 (Chris): each gets its own section and dated footnote.
      intro: 'A concept for talking with AI on a small device, Rabbit R1, by conversation instead of ask, then answer. It remembers, shows what it draws on, and turns its wheel through what you could do, not one answer. Two stories prototyped in Figma: learning Japanese before a trip, and a free afternoon in Tokyo. A course project, fall 2024.',
      hero: 'Keep: the wheel opener (WheelOpener), the R1 rebuilt in code, one answer, then the wheel turning through the others. Principle: one answer, or many.',
      idea: 'In 2024 Rabbit R1 was one of the first AI devices. It answered, ordered food and rides, played music: things a phone does better. What I loved was its wheel and its button. And I saw that we used AI one way: ask, then wait. I called it A–A, Ask–Answer or Ask–Act. It answers what you ask, but never shows you what you did not think to ask; and research was finding it leads to over-reliance.',
      ideaMedia: 'Keep: the ask-answer paradigm figure (ask-answer.webp: providing input, waiting for output). Principle: the shape of every exchange in 2024.',
      sections: [
        { title: 'What\'s missing is conversation',
          did: 'Ordering pizza shows the gap. With the R1 you hold the button and say "order me a pepperoni pizza"; with a friend you talk: are you hungry, what about half and half, the new place. A conversation is a loop: an iteration, a collaboration, after Pask, as Dubberly and Pangaro drew it.',
          why: 'Conversation gives back agency and possibilities: you decide, and you hear options you did not ask for.',
          media: 'Code: the same order two ways, side by side: one line to the R1 and one reply, against a short back-and-forth with a friend that ends somewhere neither started. Then Pask\'s model (pask.webp) as the source.' },
        { title: 'Input, Memorize, Stimulate',
          did: 'My own summary of a conversation, after Pask: Input sets a goal and picks the channels that give it context; Memorize turns what it learns into a language you share; Stimulate encourages the new, with more possibilities to act on.',
          why: 'Three steps a device can actually do, one per part of the R1.',
          media: 'Code: the loop (from loop.webp) redrawn, each step lighting as the exchange goes round.' },
        { title: 'Too small to scroll on',
          did: 'The R1\'s screen is 2.88 inches. Too small to consume on or to make on, so I used it for glances: small surprises in an ordinary day.',
          why: 'You carry it like a toy and look at it, not into it.',
          media: 'Keep: the to-scale drawing (Sizes): an iPad, a phone, the R1.' },
        { title: 'You see what it draws on*',
          did: 'Vision, GPS, voice and memory sit on the screen as widgets, linked as they feed what it says, each lighting up in turn (Process Visualization and Fluid Widgets).',
          why: 'If it answers from your context, you should see which context. In 2024 this was not common ground: "context engineering" became a term only in June 2025.',
          media: 'The real Figma frames played (as Playground OS): the widgets lighting in turn. Footnote with the date.' },
        { title: 'You choose how much it remembers*',
          did: 'A tab at the edge of the screen slides between short and long memory, and sets how far back it reaches: off, a day, a week, two weeks, a month (Memory Switch).',
          why: 'Memory is what lets a conversation build a shared language. In 2024 chatbots did not remember past chats; Gemini, ChatGPT and Claude began to in 2025. If it remembers, you should set how much.',
          media: 'The real frames: the memory tab sliding out, the range moving. Footnote with the dates.' },
        { title: 'The wheel turns through possibilities',
          did: 'Double-press the button and the wheel turns through ways to take an answer: do it, don\'t, do it better, what if you chose to (Possibility Wheel). Long-press for Curiosity Mode. Stop on one to hear more.',
          why: 'Stimulate, on the device\'s own hardware: the wheel was what made the R1 different.',
          media: 'The real frames of the wheel, played; the button presses drawn on the device.' },
        { title: 'A free afternoon in Tokyo',
          did: 'Two stories, each a clickable prototype. Before the trip, it teaches Japanese from what the camera sees (お茶, コーヒー). In Tokyo it knows the weather, where you are and when you meet a friend, and starts the conversation: nearby museums, an alley of lanterns.',
          why: 'It speaks first, from context, and you answer with the wheel.',
          media: 'The Scenario 2 frames played as a sequence; Scenario 1 as a shorter one.' },
      ],
      tryIt: 'Both prototypes are still public in Figma: Learn Japanese before a trip, and Explore a new city.',
      info: [['Role', 'Concept, interaction and UX design, solo'], ['Course', 'History and Future of Interaction Design, Carnegie Mellon University, with Paul Pangaro'], ['Year', 'Fall 2024'], ['Tool', 'Figma'], ['Status', 'Design concept, not built']],
    },
  },
  'playground-os': {
    // From the old page, legacy/works.js, the old images and GIFs, the Figma prototype (still public), and Chris's answers, December 19, 2026.
    // Kay's words: Chris took them from Kay's answers on Quora (his 2019 answer on where the Dynabook came from).
    // Agent: the old page labels the programming step "(AI Agent)", but in fall 2024 there was no concept of an agent yet, only AI assistants (Chris). Write "AI assistant"; the footnote says it is what is now called an agent.
    // The Figma file (V0ihfXRV5fQM5eiTXcEOBc, page "final": Dialogue, Space, Equipment, Search, Program frames) shows more than the old GIFs:
    // in #Chinese Dishes you ask whether anyone made a program to pick a recipe from what you have; the assistant offers Ingredient Inspector
    // (Equipments), then on request searches Tools for Camera and Smart Filter and Materials for the Chinese recipes database, and you wire them.
    // So each block comes from one part of the dock: the playground mapping, used.
    // Nature (trees, grass, insects: things to watch and copy) is the fifth playground part with no dock button: it is the real world seen through the OS (Chris).
    // "Wheels for the mind" is Steve Jobs's phrase, which Kay quotes: never give it to Kay. Check exact wording there before quoting on the page.
    origin: { kind: 'course', why: 'A one-to-two-week prototype sprint in The History and Future of Interaction Design, Carnegie Mellon, fall 2024, instructor Paul Pangaro: grow a new idea from prior art. Its maker chose Alan Kay\'s 1972 Dynabook and set it against the screens of 2024, used mostly to consume. Done alone.' },
    made: 'Software concept, no hardware or code: an OS designed in Figma, its parts taken from a playground (space, materials, tools, equipment become community, data, functions, programs). Shown in one kitchen scenario in XR: programs built from blocks bought with credits in a market, with an AI assistant.',
    handed: 'A clickable Figma prototype, four animated sequences, diagrams and hand sketches. Presented in class.',
    met: 'Meant for any device; shown in XR, over a kitchen counter while cooking. Seen now as a Figma prototype in a browser.',
    need: 'No user asked for it: a stance, after Kay, that a computer should help people make and grow. The scenario: deciding what to cook from what is on the counter.',
    means: 'In fall 2024, Vision Pro had shipped and LLMs could see and chat, but AI tools were assistants; the idea of an agent came after (Anthropic\'s "Building effective agents", December 2024). It would need a new OS and a market of shared blocks.',
    state: 'Design concept, not built. The Figma prototype is still public.',
    page: {
      // All asks answered (December 19, 2026). The class deck adds nothing beyond the sequences and the prototype; mostly an analysis of Kay.
      // Every figure names the principle it must make visible. Kay's drawings are his; the playground and devices are Chris's own sketches; the kitchen is stock footage.
      intro: 'A concept for an operating system made for creating, not consuming. Its parts come from a playground: space, materials, tools and equipment. Shown in a kitchen, through an XR device: it sees you are making dinner, shows what other cooks made, and builds a small program with you, with an AI assistant, from blocks others made. A course project, fall 2024.',
      hero: 'Code: Kay\'s 1972 drawing of two children with Dynabooks on the grass, and beside it a 2024 home screen of feeds and video. Principle: the same slab of glass, made for making in 1972, used for watching in 2024. Then the kitchen still (1-9) with the program over the counter, as the thing in context.',
      idea: 'The assignment was to take a piece of prior art, grow a new idea from it and prototype it, in a week or two. I took Alan Kay\'s 1972 paper, "A Personal Computer for Children of All Ages", and its drawing of two children on the grass, learning physics as they played a game. Kay called the Dynabook a service rather than a box: something that helps you grow and that you grow with. Fifty years later we had the tablet, and mostly we watched, scrolled and bought on it. I asked what a computer would be like if it worked like a playground, where children make things without being taught.',
      ideaMedia: 'Code: Kay\'s idea as a diagram, from the old 1-1 (personal computing = computation + display + sensing; something that helps you grow; an environment, undo, help). Principle: what Kay asked of a computer, which the playground then answers. Redrawn in the page\'s style, only the parts the page uses.',
      sections: [
        { title: 'A playground, not a desktop',
          did: 'Each part of a playground became a part of the OS. The space became the community: a safe place to explore and build together. Materials like sand and sticks became data and content, shaped and undone. Tools like a shovel became functions, computation and sensing, to get materials and use them. Equipment like a slide became programs, built before or left unfinished, ready to use or change. Nature is the real world itself, seen through the OS. The dock carries the four: Space, Materials, Tools, Equipments.',
          why: 'Kay asked for an environment with good undo, so you dare to try, and good help. A playground already gives both: sand can always be smoothed again, and what others built is there to learn from and climb on.',
          media: 'Code: my playground sketch (1-5) with its four parts lifting off it and landing on the four buttons of the dock, joined by thin dotted lines; undo and help marked where they belong. Principle: each OS part is a playground part. The real dock UI redrawn from the prototype, not a crop.' },
        { title: 'It starts from where you are',
          did: 'The OS reads the room first. In the kitchen it says it looks like you are making dinner, remembers you like trying new things, and asks what you will cook tonight. You answer in a word, and it goes on from there.',
          why: 'A computer for making should meet you inside what you are already doing, rather than wait on a home screen of apps.',
          media: 'Flow of states, code: the real chat bubbles from the prototype ("Looks like you are preparing your dinner." / "Yes, I am." …) appearing one by one over the kitchen still, with the play bar. Copy taken from the GIF frames word for word.' },
        { title: 'What others made here',
          did: 'Over the counter float what the cooking community made: dishes, a first homemade pasta, a question about the best way to season. You can join #Chinese Dishes, or just look. Blocks are traded here too: people offer the blocks they made, and you spend credits to use one.',
          why: 'On a playground you learn by watching others and using what they built. The community is the space; the blocks are its equipment, and the market is how what one person made reaches the next.',
          media: 'The project\'s own community sequence (2.gif → community.mp4), it is good as it is. Maybe a code detail of one block card with its credits, to show what a block is and that it is traded.' },
        { title: 'Build it with an AI assistant*',
          did: 'In the cooking community you ask whether anyone has made a program to pick a recipe from what you have. Not yet, the assistant says, but there is Ingredient Inspector, a program someone made, under Equipments. You ask it to find a Camera and a Smart Filter in Tools and the Chinese recipes database in Materials, and you wire them: the camera feeds the inspector, and its ingredients meet the recipes in the filter. Worried about spice, you ask; it suggests adding your health data and preferences, and the two blocks join the program. Then you run it on the counter: it inspects the ingredients, filters the recipes, and suggests stir-fried vegetables with chicken, thirty minutes, right for a quick dinner.',
          why: 'Making should not need programming. Blocks you can see and wire are the materials and equipment; the assistant is the help Kay asked for, beside you while you build. Footnote: * What is now called an agent. In fall 2024 there were AI assistants; Anthropic\'s "Building effective agents" came out that December, Operator and Claude Code in early 2025.',
          media: 'Interactive, code: the program\'s blocks redrawn from the prototype (Camera, Ingredient Inspector, Chinese recipes, Smart Filter, then Health data and Personal preferences), snapping and wiring by themselves; the assistant\'s suggestion arrives and two blocks join; press Run and each block lights as it completes, ending in the suggested recipe. Principle: data flows block to block, and the assistant adds to the program. Only the blocks and wires, over a plain counter, no full-screen crop. Ask before drawing ports and wires if the prototype is unclear.' },
        { title: 'One OS, shown in XR',
          did: 'The OS is meant for any device: a phone, a tablet, a laptop, glasses or a headset, a watch or a ring, for anyone, anywhere. The kitchen is shown in XR.',
          why: 'XR lays the interface over the real place, so the room itself becomes the playground, and the camera can see what is on the counter. Apple Vision Pro had just come out, and smart glasses since have only made that easier to imagine.',
          media: 'My device sketch (1-3), drawn in the page\'s ink, with the kitchen program sitting on the glasses and headset. Or a variants grid: the same four playground parts on four devices, only if it can be shown without inventing screens that were never designed (ask first).' },
      ],
      tryIt: 'Click through the kitchen scenario in the Figma prototype: figma.com/proto/V0ihfXRV5fQM5eiTXcEOBc/Playground-OS-scenario.',
      info: [['Role', 'Concept, interaction and UX design, solo'], ['Course', 'The History and Future of Interaction Design, Carnegie Mellon University, with Paul Pangaro'], ['Year', 'Fall 2024'], ['Tool', 'Figma'], ['Prototype', 'Dinner in the kitchen, in Figma'], ['Status', 'Design concept']],
    },
  },
  'aurora-house': {
    // From the old page, the old site's images, portfolio 25P(CMU).pdf pp. 24-25, and Chris's answers, December 19, 2026.
    // An architecture-school project: the page stays short.
    origin: { kind: 'competition', why: 'Solar Decathlon China 2021, Soochow University with the Technical University of Denmark. The pandemic kept the Danish partners away, so their first design had to be adapted to China and built without them.' },
    made: 'Two prefabricated homes (80 and 60 m²) joined by a 35 m² courtyard under a bamboo roof, built from steel factory modules sized to fit a truck (3.6 m wide); four trucks carried the whole structure. Two technical cores serve the kitchens and baths. A bamboo facade of tiles at five angles (15° to 75°), designed by its maker\'s team, mostly for its look, also for its performance.',
    handed: 'A built house, put up on site in under 20 days in summer 2021, at Zhangjiakou, Hebei; judged in August 2022.',
    met: 'Walked through and lived in, at one site.',
    need: 'The competition brief: zero-energy homes. A need that already existed.',
    means: 'Prefabrication and solar power existed. AR on a HoloLens 2 coloured every facade tile by its angle on site, and showed where the bamboo roof had drifted from the design, by over ten centimetres.',
    state: 'Built; passed the 48-hour zero-energy challenge and won an Excellence Award for its overall score; its maker, leader of the interior design group, won Best Future Designer and the Outstanding Participant Student Award. The competition houses were planned to stay in Zhangjiakou as demonstration buildings; whether it can be visited today is not confirmed.',
  },
  't1': {
    origin: { kind: 'internship', why: 'An exploration of AI earphones during an internship at Veryloving, Inc., summer 2024.' },
    made: 'A physical product: an earphone case with a screen, and a magnetic dock that turns it into a desk robot. Form and interaction designed.',
    handed: 'A concept in renders and animations. Two directions were explored; the first, lower in fidelity, is left off the page. The case itself went through several versions.',
    met: 'Carried in a pocket, held in the hand, set on a desk.',
    need: 'People already carried earphones and talked to assistants. A companion with a face on the case was a new proposal.',
    means: 'Small screens, earphones and voice assistants existed in 2024; no earphone case carried a screen and an assistant.',
    state: 'Concept; not built.',
    ask: ['Was a physical model made?'],
  },
  'banana-exoskeleton': {
    // From the old page, every original image, the code (github.com/c-hri-sw-u/BananaBrain, private, April 2025)
    // and Chris's answers, December 19, 2026. The details (cluster sizes, the energy) live in the outline below.
    origin: { kind: 'course', why: 'Computational Methods for Interactive Systems, Carnegie Mellon University, taught by Alexandra Ion, spring 2025; with Xinyi Luo, who aligned the banana outlines. Its maker\'s bananas kept going soft in a backpack, and banana cases come in one shape; after learning compliant mechanisms, its maker set out, half as a joke, to make cases that fit any banana.' },
    made: 'A 3D-printed case (PLA) of ribs on a compliant spine that bends to the banana, and the code behind its shape: a dataset of 1,382 banana outlines from stock photos, clustered into six shapes, and an optimizer that bends a ring to fit each chosen shape. Modelled in Rhino and Grasshopper.',
    handed: 'A presentation and the code; a full-size case and three scaled-down cases, one for each of three clusters.',
    met: 'Held in the hand: opened, a banana put in, closed. Never carried in daily use.',
    need: 'Banana cases were sold in one shape and fit few bananas. No one asked for a case shaped from data; the project was mostly a joke built on a real nuisance.',
    means: 'In 2025, YOLO, OpenCV, K-Means, Grasshopper and desktop 3D printers were at hand. No dataset of banana shapes existed, so one was built. Printing time was short.',
    state: 'A finished course project: printed cases, one shown holding a real banana. Not produced or sold; the code is private.',
    page: {
      // A physical work: real photos and video where they are good, figures drawn in code where they explain best.
      // The code (BananaBrain) has the real outlines (overlapping_objs/, selected_objs_10/), features and the optimizer: figures can use them.
      intro: 'A 3D-printed case that bends to fit the banana inside. Banana cases come in one shape; bananas do not. For a course at Carnegie Mellon in spring 2025, I collected 1,382 banana shapes, sorted them into six kinds, and bent a compliant ring to fit three of them.',
      hero: 'photo: the orange case around a real banana (0.png, cropped to a 3:4 portrait, media/works/banana-exoskeleton/hero.webp)',
      idea: 'My bananas kept going soft at the bottom of my backpack. Banana cases exist, but each one is a single plastic curve, and a banana that fits it is rare enough to post about: a Reddit post did, and the top reply said the case sets unrealistic standards for bananas. The course had just taught compliant mechanisms, parts that move by bending instead of hinges. So, half as a joke, the question was: can one case, or a few, fit any banana? The name says the rest: an exoskeleton for a banana.',
      ideaMedia: 'the photo from the Reddit post (reddit.webp): a banana that fits its case. The post\'s title and subreddit are not known, so the caption names neither',
      sections: [
        { title: 'Bend, not hinge',
          did: 'I printed and tested seven compliant mechanisms from the 3D-printing community, then chose The Ring by BØDEX: a circle of identical units that squeezes into new shapes. Each unit can bend in and out only so far. I reduced the ring to points and edges, with the angle θ at each point as the thing that changes.',
          why: 'The four needs, from the original: it must bend far enough for many bananas; its shape must be something an optimizer can change; its parameters must be easy to compute; and it should break into simple, identical units.',
          media: 'photo: The Ring by BØDEX, round, then squeezed by hand (ring.mp4: the two photos, round and squeezed, taking turns). The seven mechanisms photo (3.png) was left out at Chris\'s word: too plain' },
        { title: 'A dataset of bananas',
          did: 'No dataset of banana shapes existed, so I built one: photos of single bananas from alamy, iStock and Google Images, cut out with YOLO and edge detection, 1,382 left after duplicates. For each: the outline, back and belly, stem and tip, the centreline and the widest diameter; then turned the same way and scaled so the widest diameter is 100.',
          why: 'A banana curves mostly in one plane, so a 3D fit becomes a 2D one: an outline is enough.',
          media: 'code (BananaSteps): one real banana (banana_raw_00126) through the steps under tabs: cut out, outline, back and belly, centreline, widest, levelled; only at the last step, aligned, do 120 others come in and overlap it, moved by the project\'s real alignment (each cluster laid on one middle)' },
        { title: 'Six shapes, three cases',
          did: 'Three numbers describe each banana: how much the centreline curves, where it curves most, and how long it is for its width. K-Means split them into six clusters: short and straight, short and curved, long and straight, long and slightly curved, long and curved in the middle, and four odd ones. Xinyi aligned the outlines in each cluster so they overlap, and I took three that differ most: short and straight (272 bananas), long and slightly curved (38), long and curved in the middle (209). The largest cluster, short and curved (442), was not one of them.',
          why: 'One case cannot fit every banana, but a few unlike each other can cover the range.',
          media: 'code (BananaShapes): six tiles, one per cluster, its aligned outlines laid over each other, its name and count; the more bananas, the darker. No feature means (all are scaled to one width, and mismeasured ones skew them), no mark for the three with cases' },
        { title: 'Fitting the ring',
          did: 'The ring starts as a circle of 24 points around ten of a cluster\'s outlines. Each step moves every point downhill on an energy: stay close to the outlines, and much closer to never cutting into a banana; pull the edges tight, like a rubber band, and keep the ring smooth; push every angle to 90° or more and every edge to between 35 and 85 units (penalties, not hard rules: cluster 3 ends with one corner at 81°). A step that would make the ring cross itself is shortened.',
          why: 'The limits are the mechanism\'s: a unit can only bend so far, and the edges stay near one length, so whatever shape the ring ends in can still be printed as the same chain of units.',
          media: 'code (BananaFit): a real run of Optimization.py, unchanged, on each cluster\'s ten outlines, replayed: the start circle fades as the ring closes in, then the final angles (on a phone, the six sharpest); the clusters as tabs below' },
        { title: 'From outline to case',
          did: 'In Grasshopper the outline becomes a case, fully parametric: ribs grow in two rows from a spine along the back, and the spine on the belly slides, so the case opens, takes the banana and bends with it. I printed one case at full size, in orange, and it holds a real banana; the three cluster cases were printed smaller, because the course ran out of printing time.',
          why: 'A case that only matched one outline would be the plastic case again. The ribs and the sliding spine let each case bend a little further, to the bananas around its cluster.',
          media: 'code (BananaCase), a part, not the whole: a stretch of the fitted ring\'s back as lines and angles, then a block per edge joined by thin flexures, then tilted into 3D with rigid rib arcs above and below (from Write-up.pdf, test1.stl, bnn1.stl and 2d_to_3d.gh in the course folder); then the fit video (fit.mp4)' },
      ],
      // Process, after Info: the ring, the ring bent to an outline, the case (to-3d-joined.webp, the white gaps cut out);
      // then the three scaled-down cases (cases.webp)
      info: [['Role', 'Idea, data collection, computer vision, clustering, shape optimization, parametric 3D design, 3D printing'], ['Team', 'Yixi (Chris) Wu, Xinyi Luo (outline alignment)'], ['Course', 'Computational Methods for Interactive Systems, Carnegie Mellon University'], ['Instructor', 'Alexandra Ion'], ['Year', 'Spring 2025'], ['Tools', 'Python, OpenCV, YOLO, K-Means, Rhino, Grasshopper, FDM printing in PLA'], ['Status', 'Course project; printed prototypes']],
    },
  },
  'hill-making': {
    origin: { kind: 'own', why: 'A piled stone hill in a park near home was its maker\'s favourite place as a child; old garden owners used such hills to let out their feelings. A personal project, solo, fall 2023.' },
    made: 'A responsive space in a piled stone hill: stones with skin and pulse sensors on an Arduino, a small model that sorts four feelings, and generated images (TouchDesigner) and music (ChatGPT, Stable Audio).',
    handed: 'An analysis of piled stone hills as five kinds of space, a working sensing stone, the system installed in a real stone hill, and a demo video filmed there.',
    met: 'Touched and walked through, in the caves of one stone hill.',
    need: 'Nobody asked for a garden that reads feelings. The work asks how an old place for letting out feelings could answer them.',
    means: 'The sensors and generators were off the shelf in 2023. Reading feelings from skin and pulse is unreliable.',
    state: 'Installed in a real stone hill, where the demo video was filmed.',
  },
  'piko': {
    origin: { kind: 'course', why: 'Building User-Focused Sensing Systems, Carnegie Mellon, spring 2025, taught by Mayank Goel and Yuvraj Agarwal: a semester project, a sensing system built around its users. A team of four, led by its maker, proposed a companion robot pet that blends a wearable, an AI companion and a fashion item; after Mirumi and Apple\'s ELEGNT.' },
    made: 'A koala hand puppet over a 3D-printed skeleton, worn on the chest. Inside: two Raspberry Pi Zeros, a speaker, two servos for head and arms, a camera looking down at the phone, a button in the head. A YOLOv8 model on a laptop spots a hand on a phone; Gemini judges the excuse spoken after a tap.',
    handed: 'A working team prototype; a demo video; a final report and a presentation (May 2025).',
    met: 'At the final demo in class, worn by teammates and classmates; on the chest or on a desk.',
    need: 'Doomscrolling: Gen Z spent about 6.6 hours a day on social media, and most knew it. Screen-time limits and notifications were easy to ignore. No wearable companion answered it.',
    means: 'In 2025, Pi Zeros, small cameras, cheap servos and the Gemini API were at hand. The Pi was too slow for the detector, so video went to a laptop; one board could not drive sound and servos together. Free conversation was cut for time.',
    state: 'Prototype working at the final demo in spring 2025. The prototype no longer exists; a demo video is on YouTube.',
    // Answers (2026-12-19) are in the page outline: team lead; koala and puppet chosen by its maker; chest for lack of time.
    page: {
      // A physical prototype that no longer exists: the real recordings and photos carry it; figures in code only
      // where they explain what a recording cannot (what the camera sees, how the taps work, what sits inside).
      intro: 'Piko is a koala that sits on your chest and notices when you start doomscrolling. It wiggles, makes a small sad sound, and waits for your excuse. A team prototype for Building User-Focused Sensing Systems at Carnegie Mellon, spring 2025; I led the team of four and built its body.',
      hero: 'caught.mp4, recorded with the prototype: it catches its wearer scrolling, and the phone goes down. Beside it, a classmate scrolling with Piko on the chest (fan-2), and the koala alone (koala.webp, cut out).',
      idea: 'Three things were in the air that year. Wearable devices had been imagined since the 1980s, yet the Apple Watch had looked almost the same for ten years. AI companions were the craze, and most were played with for a week, then left on a shelf. Labubu was everywhere, but it does not know who you are. Put together: a companion worn on the body is closer, with you all day, and senses more, so it can help with more and read the moment better.',
      ideaMedia: 'my concept sketches (concept-1, concept-2); the reasons diagram, the three overlapping into "a closer bond" (Reasons.astro, from scripts/gen-reasons.py), redrawn in the lab style',
      sections: [
        { title: 'It catches you doomscrolling',
          did: 'A camera on its chest looks down at your hands. When a hand stays near a phone for two or three seconds, Piko shakes and makes a sad sound. Tap its head and give your excuse in five seconds; Gemini judges it, strictly or not. A good reason gets a shy nod and thirty seconds of peace; a bad one, more anger. Three sad answers in a row, and it sends a kind note instead.',
          why: 'Screen-time limits and notifications are easy to wave away. A creature you wear answers with feelings, not numbers, and it does not judge.',
          media: 'the real recording (caught.mp4) for the moment; a figure in code for what a recording cannot show: the camera\'s view from the chest, the phone and the hand found, the two-to-three-second count, then the excuse judged; with the photo from above, Piko on a chest, its camera under the chin (fan-1)' },
        { title: 'One tap to talk, two for quiet',
          did: 'It works on a desk or on you. One tap: talk to it. Two taps: quiet mode, where it still notices, but only sends a note to your phone; one tap there shares news, and it claps if the news is good.',
          why: 'Among people, a koala shaking on your chest is too much. Quiet mode keeps it useful without making a scene.',
          media: 'the interaction flow (flow.webp) redrawn as a figure: tap the koala\'s head once or twice and the state changes; the side view of it worn on its cord (fan-6)' },
        { title: 'Four moods, four sounds',
          did: 'I designed its moods and its behaviors: a curious tilt, happy clapping, a shy greeting, an angry shake, each with its own sound, played low. My teammates scripted them into each moment.',
          why: 'It has no face that moves and no words most of the time; the head, the arms and a sound have to say everything.',
          media: 'moods.mp4, the four moves recorded; a classmate dancing along as it waves its arms (fan-5)' },
        { title: 'A skeleton inside a puppet',
          did: 'I chose a koala because it is cute, and a hand puppet because the hand already has a way in: no holes to cut. I designed, modeled and 3D-printed the skeleton inside, through many rounds: fitting the koala and the electronics, joining the parts, holding the gears so they turn and mesh, opening it easily for repair, strong but light, printed in a direction that does not snap.',
          why: 'It had to move its head and arms, hold two computers, and survive being worn and opened every day.',
          media: 'inside.webp, the generations of printed parts and the assembled skeleton; perhaps an exploded view in code, only after asking how the parts really fit' },
        { title: 'Two tiny computers',
          did: 'One Raspberry Pi Zero hears, sees and talks to Gemini; the other moves the head and arms, because sound and servos clashed on one board. The camera\'s frames go to a laptop to find the phone, since the Pi was too slow.',
          why: 'Honest limits of a semester: cloud calls add delay, the camera is always on, and free conversation was cut for time.',
          media: 'system.mp4, or the system drawn in code' },
      ],
      info: [['Role', 'Team lead: concept, hardware, skeleton design and printing, servos and taps, moods and behaviors'], ['Team', 'Ashveen Banga, Leo Liu, Narayan Ashanahalli'], ['Course', 'Building User-Focused Sensing Systems, Carnegie Mellon University'], ['Instructors', 'Mayank Goel, Yuvraj Agarwal'], ['Year', 'Spring 2025'], ['Video', 'https://youtu.be/TZLEKZw-F2s']],
      // After the info, a Process row: classmates trying it on (fan-3, fan-4), with the photos not used above.
    },
  },
  'bread-reader': {
    origin: { kind: 'course', why: 'Waste Machines, an Advanced Synthesis Options Studio at Carnegie Mellon\'s School of Architecture, fall 2024, taught by Daragh Byrne: take discarded electronics apart, question planned obsolescence, make something new. Its maker proposed a pair, a toaster that takes hard drives and a NAS that reads bread. The laser parts meant for the reader could not be hacked; an old handheld scanner could. Only the reader was built, in the toaster.' },
    made: 'A machine: a $10 Walmart toaster stripped to its frame, and a ten-year-old Wolverine PASS-100 handheld scanner from eBay. A foil sensor on the lever and a button at its bottom drive an Arduino and two relays, which press the scan button and cut the scanner\'s USB; pulleys turn its roller as the lever falls. Python on a Mac reads the pores as words, GPT-3.5 writes a poem, OpenAI\'s voice reads it, and it is printed.',
    handed: 'The working machine, shown at the studio\'s exhibition; a poster, "Bread Is Data", explaining the reading; the poems printed there; a demo video. The code is a private repository.',
    met: 'At the exhibition, December 10, 2024: a visitor pushes a slice down, hears the poem, and takes home the bread and its printed poem.',
    need: 'None asked for. Discursive design: data is consumed like food, without a thought for its cost, global or personal. A poem is a few bytes and can last centuries. Meant to be symbolic, not useful.',
    means: 'In 2024, old handheld scanners were cheap; OpenCV, the OpenAI APIs and Arduino were at hand. The scanner could not scan and send at once, its casing would not open, and there was no spare. One person built it in about five weeks.',
    state: 'Built, and working at the show on December 10, 2024. The machine no longer exists; photos, the poster, the poems and a video remain.',
    page: {
      // A physical work: real photos and video of the machine where they are good, figures drawn in code where they explain best.
      intro: 'How much data is in a slice of bread? To a scanner, about two megabytes. To Bread Reader, a poem of 150 bytes. It is a machine made from a $10 toaster nobody claimed and a ten-year-old handheld scanner: push a slice down, and it reads the pores as words, writes a poem around them, reads it aloud and prints it. Made for Waste Machines, a studio on electronic waste at Carnegie Mellon, fall 2024.',
      hero: 'video: a slice pushed down, the poem read aloud, the page printing (from the raw clips in breadReader_videoMaking, IMG_0012 to IMG_0039, or the demo video). Then the machine from above at the show (Assets 1.webp)',
      idea: 'The studio took discarded electronics apart to see how they are made to be thrown away. Two of the things I brought back looked alike: a two-bay NAS, its drives standing in two slots, and a two-slice toaster. So I imagined them trading places: a toaster that takes hard drives, and a machine that reads bread. Data is consumed like bread, every day, without a thought for where it comes from. I wanted to turn it the other way: take the plainest thing on the breakfast table, read data out of it, and make that data into something worth keeping. A poem is only a few bytes, and it can last for centuries.',
      ideaMedia: 'the toaster taken apart on the bench (Assets 9.webp, media parts.webp); later perhaps the mid-review pair drawn in code',
      sections: [
        { title: 'Scanning bread like making toast',
          did: 'I first planned the reader inside a NAS, with the laser parts of a broken scanner on a rail; they could not be hacked. It went into a $10 toaster instead, with an old handheld scanner along its side. Push the lever, and foil on it triggers the scan; pulleys turn the scanner\'s roller, so it thinks it is rolling over a page; a button at the bottom ends it.',
          why: 'Everyone knows what to do with a toaster: drop a slice in, push the lever down. Taking over the scanner\'s power, button and motion means a visitor does only that.',
          media: 'the live piece: an interactive toaster drawn in code; drag the lever down (or watch it demo itself), the scan builds line by line, and smears into one repeated line if the roller stops. Before it, a concept: an exploded view after the five sketches, assembling in a loop. Real video beside: the lever pressed, bands turning the pulleys (IMG_0032, media lever.mp4)' },
        { title: 'Bread is data',
          did: 'The scan is turned grey and shrunk until each cell is one value. The background and the darkest cells, the pores, are blanked; the edge becomes ///. Each shade becomes a letter, darkest A to lightest Z. The letters around each pore form a set, and a word from 5,000 common English words is kept if its letters all come from the set.',
          why: 'To the scanner a slice is just a picture, and a picture is just numbers. Reading the pores the way one reads letters keeps every slice its own: no two give the same words.',
          media: 'concept, animated in code: the real scanned slice (the poster\'s, as in Decode.astro and decode-grid.json) going through the steps, colour, grey, grid of numbers with /// edges, pores, letters, letter sets, matched words lighting up (ON, FEMALE, HEAD, GILL, LIFE ...). Grounded in imgProcessing.py and wordForming.py' },
        { title: 'Then the bread speaks',
          did: 'The words, in the order they were found, go to GPT-3.5 Turbo with a few rules: use them in that order, do not change them, keep lines short, no title. The found words are set in capitals. OpenAI\'s voice reads the poem aloud, and a page is printed on the spot: the slice drawn in characters, its pore letters, the poem, and breadReader down the side.',
          why: 'A poem, not the melody also proposed: a melody needs to be continuous to sound good, while words are discrete, and so are the pores. Keeping the words\' order and form means the bread still decides what is said.',
          media: 'variants grid, in code: the printed page rebuilt from printing.py\'s template (bread in 4px characters, letters, poem, the vertical watermark), four of them with four real poems from the show (breadPoems.pdf), each typing out' },
        { title: 'Every slice, a different poem',
          did: 'At the exhibition on December 10, 2024, visitors pushed in their slices and took home their bread and its poem. The poems were pinned to a board, each with its slice, beside the "Bread Is Data" poster.',
          why: 'The machine is the argument; the wall is the evidence. Seven slices, seven poems that share no line.',
          media: 'the thing in context, real photos: the wall of poems (Assets 2.webp), the stand with the poster (3.webp, 4.webp), the room (5.webp)' },
      ],
      info: [['Role', 'Concept, hardware hacking, fabrication, software; solo'], ['Course', 'Waste Machines, Advanced Synthesis Options Studio, School of Architecture, Carnegie Mellon University'], ['Instructor', 'Daragh Byrne'], ['Year', 'Fall 2024'], ['Shown', 'Waste Machines exhibition, Studio Theatre, Cohon University Center, December 10, 2024'], ['Made with', 'A toaster, a handheld scanner, Arduino, Python, OpenCV, OpenAI API'], ['Status', 'Shown working; the machine no longer exists'], ['Video', 'youtu.be/qmIV9mdoruA']],
    },
  },
  'vive-towers': {
    origin: { kind: 'own', why: 'Unfinished towers across China, where buyers moved in without doors, water, power or gas. A personal project, solo, fall 2022.' },
    made: 'An architectural and urban proposal: structures hung between unfinished towers, grown where residents need them.',
    handed: 'Drawings of a proposal set in 2030.',
    met: 'As designed: lived in, between the towers of one unfinished estate. Seen only as drawings.',
    need: 'Residents of unfinished estates lived without water, power or gas: a real need. The proposal answers it with a city its people build themselves.',
    means: 'In 2022, self-growing structures, sensor-led planning and a city run as a DAO did not exist.',
    state: 'Proposal only.',
  },
};
