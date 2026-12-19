// The new long work pages, one scroll each, after humansize's: an intro and a hero, the idea, a few sections (one design
// decision each), how to try it, and the info. Drafted from the outline in map-facts.ts; every sentence must stand on
// that work's fact card. Shown only in the lab for now, at /lab/a/works/<id> and /lab/b/works/<id>.
export type Media = { src: string; poster?: string; alt: string; caption?: string };
export type PageSection = { title: string; text: string[]; media?: Media[]; mediaAfter?: number; mediaRows?: number[]; figure?: 'risee-idea' | 'risee-actions' | 'risee-rings' | 'risee-match' | 'risee-eyes' | 'risee-versions' | 'nightshift-idea' | 'nightshift-touch' | 'nightshift-minute' | 'nightshift-tap' | 'nightshift-notch' | 'bread-decode' | 'bread-slices' | 'bread-scanner' | 'bread-poem' | 'justjazz-band' | 'justjazz-keys' | 'justjazz-answers' | 'justjazz-form' | 'justjazz-iterate' | 'justjazz-details' | 'justjazz-model' | 'banana-fit' | 'banana-steps' | 'banana-shapes' | 'banana-case' | 'banana-ring' }; // figure: drawn in code, shown in place of media
// In a section's text, [label](work:id) links to another work: its new long page where there is one, else its page.
export type WorkPage = {
  title: string;
  // What the map's reel shows, the first as the cover: pictures (animated ones too), or 'fig:<name>', a figure drawn
  // in code, live on the reel (the map page lists which), or 'icon', the page's app icon, unframed. {style} in a
  // picture's path becomes a or b. '…@1.2' sets a picture's size by hand (else its place in the list decides: the
  // cover 1, then .9, .82…; its shape does the rest).
  reel?: string[];
  icon?: string; // the app's own icon as it ships (on macOS: the rounded square with its margin), above the title
  years: string;
  intro: string;
  hero: Media;
  // Pictures drawn in code that open the page, in order, in place of the hero: the concept, then the product in use.
  opening?: ('risee-orbit' | 'risee-screen' | 'nightshift-screen' | 'justjazz-stage')[];
  sections: PageSection[];
  tryIt?: { text: string[]; code?: string; links: { label: string; url: string }[] };
  info: [string, string, string?][]; // label, value, link
  // After the info, as humansize's Process: how it was made, told in rows. A row of one is wide, or narrow if said;
  // two or three side by side when they tell one thing.
  process?: { media: Media[]; narrow?: boolean }[];
};

const R = '/media/works/risee';
const B = '/media/works/banana-exoskeleton';
const clip = (name: string, alt: string, caption?: string): Media => ({ src: `${R}/site/${name}.mp4`, poster: `${R}/site/${name}-poster.jpg`, alt, caption });

export const pages: Record<string, WorkPage> = {
  // Draft: the figures are being made one by one (outline in map-facts.ts, 'banana-exoskeleton'). Text from the outline.
  'banana-exoskeleton': {
    title: 'Banana Exoskeleton',
    years: 'Spring 2025',
    intro: 'A 3D-printed case that bends to fit the banana inside. Banana cases come in one shape; bananas do not. For a course at Carnegie Mellon in spring 2025, I collected 1,382 banana shapes, sorted them into six kinds, and bent a compliant ring to fit three of them.',
    hero: { src: `${B}/hero.webp`, alt: 'An orange 3D-printed case of ribs and spines wrapped around a ripe banana' },
    reel: [`${B}/hero.webp@1`, `${B}/dataset.webp`, 'fig:banana-fit@.62', 'fig:banana-case@.66'], // in the order of the work: the case on a real banana; the dataset played fast (an animated webp, its blue ground cut away: the reel shows no video); the ring fitting short and straight bananas; from lines to ribs, three in one; the last two live
    process: [
      { media: [{ src: `${B}/to-3d-joined.webp`, alt: 'Three steps: the ring squeezed by hand, a chain of the same units bent to a banana outline, and the printed case held in a hand', caption: 'The ring, the ring bent to an outline, the case.' }] },
      { media: [{ src: `${B}/cases.webp`, alt: 'Three white printed cases, ribs on a curved spine, each bent to a different banana shape', caption: 'The three scaled-down cases, one for each chosen cluster.' }] },
    ],
    sections: [
      {
        title: 'The idea',
        text: [
          'My bananas kept going soft at the bottom of my backpack. Banana cases exist, but each one is a single plastic curve, and a banana that fits it is rare enough to post about: someone did, and the top reply said the case sets unrealistic standards for bananas.',
          'The course had just taught compliant mechanisms, parts that move by bending instead of hinges. So, half as a joke, the question was: can one case, or a few, fit any banana? The name says the rest: an exoskeleton for a banana.',
        ],
        media: [{ src: `${B}/reddit.webp`, alt: 'A banana lying in a yellow plastic banana case that happens to fit it', caption: 'The photo from the Reddit post: a banana that fits its case.' }],
      },
      {
        title: 'Bend, not hinge',
        text: [
          'I printed seven compliant mechanisms from the 3D-printing community and tried them by hand, then chose The Ring by BØDEX: a circle of identical units that squeezes into new shapes. Each unit can bend in and out only so far. I reduced the ring to points and edges, with the angle at each point as the thing that changes.',
          'It had to bend far enough for many bananas, its shape had to be something an optimizer could change, its parameters easy to compute, and it should break into simple, identical units.',
        ],
        figure: 'banana-ring',
        mediaAfter: 2, // the photo of the ring first, then the close-up of one joint under it
        media: [
          { src: `${B}/ring.mp4`, poster: `${B}/ring-poster.jpg`, alt: 'A printed ring of identical cells held in two hands, round, then squeezed into a new shape, and round again', caption: 'The Ring by BØDEX, round, then squeezed.' },
        ],
      },
      {
        title: 'A dataset of bananas',
        text: [
          'A banana grows down first, pulled by gravity, then each finger turns up toward the light, so it bends one way, in one plane. That made the problem smaller: a 3D fit becomes a 2D one, and an outline is enough.',
          'No dataset of banana shapes existed, so I built one: photos of single bananas from alamy, iStock and Google Images, cut out with YOLO and edge detection, 1,382 left after duplicates. For each, the code finds the outline, the back and the belly, the centreline and the widest cross-section, then turns it to lie like the rest and scales it so the widest is 100.',
        ],
        figure: 'banana-steps',
        mediaAfter: 2, // why it curves (a bunch on the plant) beside the dataset played fast, then the steps the code takes on one banana
        media: [{ src: `${B}/bunch.webp`, alt: 'A bunch of green bananas still on the plant, every finger curving upward', caption: 'On the plant, every finger turns up. Photo: Forest and Kim Starr, CC BY 3.0.' }, { src: `${B}/dataset.webp`, alt: 'Cut-out bananas flicking past one after another, each a different shape', caption: 'The dataset, played fast.' }],
      },
      {
        title: 'Six shapes, three cases',
        text: [
          'Three numbers describe each banana: how much the centreline curves, where it curves most, and how long it is for its width. K-Means split the bananas into six clusters: short and straight, short and curved, long and straight, long and slightly curved, long and curved in the middle, and four odd ones. Xinyi aligned the outlines in each cluster so they overlap, and I took the three that differ most for the cases.',
          'One case cannot fit every banana, but a few unlike each other can cover the range.',
        ],
        figure: 'banana-shapes',
      },
      {
        title: 'Fitting the ring',
        text: [
          'The ring starts as a circle of 24 points around ten of a cluster’s outlines. Each step moves every point downhill on an energy: stay close to the outlines, and never cut into a banana; pull the edges tight and keep the ring smooth; push every angle to 90° or more and every edge to between 35 and 85 units. These are penalties, not hard rules: on the long, slightly curved bananas one corner ends at 81°.',
          'The limits are the mechanism’s: a unit can only bend so far, and the edges stay near one length, so whatever shape the ring ends in can still be printed as the same chain of units.',
        ],
        figure: 'banana-fit',
      },
      {
        title: 'From outline to case',
        text: [
          'In Grasshopper the outline becomes a case, fully parametric: ribs grow in two rows from a spine along the back, and the spine on the belly slides, so the case opens, takes the banana and bends with it.',
          'I printed one case at full size, in orange, and it holds a real banana. The three cluster cases were printed smaller, because the course ran out of printing time.',
        ],
        figure: 'banana-case',
        media: [
          { src: `${B}/fit.mp4`, poster: `${B}/fit-poster.jpg`, alt: 'Two hands open a white printed case, put a printed banana in and close it', caption: 'A scaled-down case, with a printed banana.' },
        ],
      },
    ],
    info: [['Role', 'Idea, data, computer vision, clustering, shape optimization, parametric 3D design, 3D printing'], ['Team', 'Yixi (Chris) Wu, Xinyi Luo (outline alignment)'], ['Course', 'Computational Methods for Interactive Systems, Carnegie Mellon University, with Alexandra Ion'], ['Year', 'Spring 2025'], ['Tools', 'Python, OpenCV, YOLO, K-Means, Rhino, Grasshopper, PLA printing']],
  },
  // From the outline in map-facts.ts ('justjazz'); the figures are drawn in code, from JustJazz's own modules.
  'justjazz': {
    title: 'JustJazz',
    years: 'December 2026',
    intro: 'A jazz quartet plays in the browser, and one of the instruments is yours. Press any key: the band listens, makes room, and answers with your own phrase, changed. Anyone can sit in on a jazz show and feel the fun of improvising.',
    hero: { src: '/media/works/justjazz/band.mp4', alt: '' }, // unused: the opening replaces it
    opening: ['justjazz-stage'],
    reel: ['fig:justjazz-stage@1', 'fig:justjazz-window@.62', 'fig:justjazz-angel@.42'], // the page as it is, live, with a visitor playing; the window on the street; the angel, who is the model
    sections: [
      {
        title: 'The idea',
        text: [
          'In May I went to New Orleans and spent four nights in a row in jazz bars. I came home loving jazz. Its soul, to me, is the live show: the improvising, and how the players fit together without a word.',
          'I hardly play an instrument and cannot read music. I wanted someone like me to feel that magic: whatever you press sounds good, the band always takes it up, and what you play, even your applause, changes where the tune goes next.',
          'I built it in two days, and spent most of them learning how jazz players improvise and play together, until I understood the trick of it. Then I put that into the band.',
        ],
      },
      {
        title: 'Drawn like an old cartoon',
        text: [
          'One of the first things I settled: everything is drawn by code in one crayon line, four instruments and no players, swaying and stretching with what they play.',
          'I wanted to take the expertise and the complexity out of music. Early cartoons like Tom and Jerry and Mickey Mouse came to mind at once, with their exaggerated instruments.',
        ],
        figure: 'justjazz-band',
      },
      {
        title: 'Any key sounds good',
        text: [
          'In jazz every chord has a scale of its own: seven notes that sit well over it. Four of them are the chord itself and sound at rest; the other three lead back to them. Players who know the chords stay among those notes without thinking, and the chords change every bar or two.',
          'So a key here is not a fixed note. It is a place in the scale of the chord sounding now: the same key plays an F over one chord and an F sharp over the next, and the name on it changes. The keys of the chord are solid, the others faint. Right is higher, and so is up. The first key you press already fits.',
          'Hold Shift for a note a little off, on purpose. Jazz has a way with those too: keep holding it, and the piano moves to a nearby chord the note belongs to, so the odd note sounds meant.',
        ],
        figure: 'justjazz-keys',
      },
      {
        title: 'Always taken up',
        text: [
          'Stop for most of a beat, and your phrase is over. The band answers it in one of fourteen ways, all of them below (I brainstormed them with AI). Some change your line, some take a piece of it, some are about who answers, and some leave you room.',
          'This is what I heard in New Orleans: someone plays a line, and the others pick it up. Here, whatever you play, someone answers it.',
        ],
        figure: 'justjazz-answers',
      },
      {
        title: 'A model that only chooses',
        text: [
          'Fourteen answers, but which one? That is all a model decides here. Rules write every note, from your phrase and the chord of the moment; a small decision model only picks.',
          'A decision model is not a chat model: it writes nothing back. It is given a situation in plain words and a list of options, each with a line on when it fits, and it returns a weight for each. JustJazz uses perplexity/pplx-decider-flash-v1.2, through OpenRouter. Its options are the fourteen answers above, and their lines are the last column of that table.',
          'A quarter of a beat after you stop, the page puts what it heard into a few lines of words, for the model to read: what your phrase was like, where the music is, how you took the last answers, what you clapped for. The rules first strike out the answers that cannot fit, and the model weighs the rest. On the site, the angel at the start of the line is the model: she looks up while she thinks, and her halo marks the answer she picked.',
          'She has a second and a half. If she is late, the rules weigh the answers themselves, so the music never waits. I put the same situations to six decision models and kept the one that was quick and chose well. A thousand questions cost about half a cent.',
        ],
        figure: 'justjazz-model',
      },
      {
        title: 'You change the tune',
        text: [
          'A jazz tune is a few bars of chords played round and round. The band plays its melody, the head, then each player takes a turn at a solo over the same chords, and the head comes back to close it.',
          'Here the head is made up on the spot, from one small idea. Play a few notes while the band comes in, and they become that idea. A note or two over the head is an ornament, and the band plays on; a note at the end of your phrase turns the next two bars towards it. What you played comes back in the solos, taken further, and in the head at the end.',
          'Clap, and whoever played the line you just heard goes on with it. It comes back later in the tune, a little different each time.',
        ],
        figure: 'justjazz-form',
      },
      {
        title: 'How it got better',
        text: [
          'It played on the first afternoon. After that, almost every change was about sounding more like a band, each one a piece of jazz I had just learned.',
        ],
        figure: 'justjazz-iterate',
      },
      {
        title: 'Design details',
        text: [
          'See what became of your notes. Someone who cannot read music would not hear that the tune changed because of them, so it has to be seen, on the line under the band. Every kind of mark on it means one thing. Your notes are solid; what the band made of them is hollow, with a dotted thread back to yours; what it plays of its own is only a thin line. A note played off is crooked, and the piano\'s colour spreads under it when it changes the chord. A halo marks what the model chose, a heart what you clapped for, and a few words say what the band did.',
          'Whoever has the floor stands out: a light falls on it, it steps forward and grows, the others step back, and it moves with every note, throwing out notes, stars and hearts in its own colour. The scribble on the floor under it turns that colour too, the same colour as its notes on the line, so you can tell who is playing which line.',
          'A window on the street. In New Orleans many bands play right by the window, and more than once that is how I was drawn in. Here people walk by in time with the band, and the better it plays, the more of them stop to listen, and for longer: a reward you can see. The window also gives the flat page some depth, and says that you are inside. It is drawn in line, like the angel, with no colour of its own. After dark a street lamp stutters on, while a blues is on it rains, and now and then a cat jumps onto the sill.',
          'Music for when nobody plays. That was in my first notes on the idea. The page opens with the band already playing, with no start screen, and left alone it plays the whole evening. The cup at the top right makes it music to work or eat by: the keys are put away, two lamps hang low, there is no applause, no drum solo and nothing loud, the tunes are twice as long, and the piano leads from one into the next. Play a note, and you are on stage again.',
        ],
        figure: 'justjazz-details',
      },
    ],
    tryIt: {
      text: ['JustJazz is free, with nothing to install. Open it and press any key, or tap the keys on a phone. Add ?tune=blues to the address to begin with a blues.'],
      links: [{ label: 'Join the show', url: 'https://justjazz.gochris.work' }, { label: 'Source', url: 'https://github.com/c-hri-sw-u/JustJazz' }],
    },
    info: [
      ['Role', 'Design and development, solo'],
      ['Year', 'December 2026, in two days'],
      ['Platform', 'Web, on a computer or a phone'],
      ['Status', 'Live'],
      ['Made with', 'Web Audio, Canvas, and a decision model'],
      ['Code', 'Source-available, PolyForm Noncommercial', 'https://github.com/c-hri-sw-u/JustJazz'],
      ['Site', 'justjazz.gochris.work', 'https://justjazz.gochris.work'],
    ],
  },
  // Draft: the text, figures and photos are in; the reel is still to make (see 'bread-reader' in map-facts.ts).
  'bread-reader': {
    title: 'Bread Reader',
    years: 'Fall 2024',
    intro: 'How much data is in a slice of bread? To a scanner, about two megabytes. To Bread Reader, a poem of 150 bytes. It is a machine made from a $10 toaster nobody claimed and a ten-year-old handheld scanner: push a slice down, and it reads the pores as words, writes a poem around them, reads it aloud and prints it. Made for Waste Machines, a studio on electronic waste at Carnegie Mellon, fall 2024.',
    hero: { src: '/media/works/bread-reader/machine.webp', alt: 'Bread Reader at the exhibition, from above: a stripped toaster wired to a handheld scanner along its side, a slice in its slot, another slice on the table' },
    reel: ['/media/works/bread-reader/machine.webp@1', '/media/works/bread-reader/letter.webp', 'fig:bread-decode'], // the machine, what it prints (the slice in letters, its poem, the name; redrawn from the print template), the slice read as data, live
    sections: [
      {
        title: 'The idea',
        text: [
          'The studio took discarded electronics apart to see how they are made to be thrown away. Two of the things I brought back looked alike: a two-bay NAS, its drives standing in two slots, and a two-slice toaster. So I imagined them trading places: a toaster that takes hard drives, and a machine that reads bread.',
          'Data is consumed like bread, every day, without a thought for where it comes from. I wanted to turn it the other way: take the plainest thing on the breakfast table, read data out of it, and make that data into something worth keeping. A poem is only a few bytes, and it can last for centuries.',
        ],
        figure: 'bread-slices',
      },
      {
        title: 'Scanning bread like making toast',
        text: [
          'I first planned the reader inside the NAS, with the laser parts of a broken scanner on a rail; they could not be hacked. It went into the toaster instead, with an old handheld scanner along its side.',
          'Push the lever, and foil on it triggers the scan. Pulleys turn the scanner\'s roller, so it thinks it is rolling over a page. A button at the bottom ends it.',
          'Everyone knows what to do with a toaster: drop a slice in, push the lever down. Taking over the scanner\'s power, button and motion means a visitor does only that.',
        ],
        figure: 'bread-scanner',
        mediaAfter: 1, // the whole machine, then its lever at work, after the paragraph that says what it is made of
        mediaRows: [1, 1],
        media: [{ src: '/media/works/bread-reader/side.webp', alt: 'The finished machine on a desk: a stripped toaster with a slice standing in its slot, the foil-wrapped lever on its side, blue bands round its pulleys, the handheld scanner strapped along it, and a bag of bread beside it', caption: 'The machine: the toaster, its foil-wrapped lever, and the scanner strapped along its side.' }, { src: '/media/works/bread-reader/lever.mp4', poster: '/media/works/bread-reader/lever-poster.jpg', alt: 'Close-up of the machine\'s side: a hand presses the foil-wrapped lever down, and the blue bands turn the pulleys and the scanner\'s roller', caption: 'Pushing the lever turns the scanner\'s roller.' }],
      },
      {
        title: 'Bread is data',
        text: [
          'The scan is turned grey and shrunk until each cell is one value. Cells much lighter or darker than the rest are blanked: the background, and the pores. The edge becomes ///. Each shade becomes a letter, darkest A to lightest Z.',
          'The letters around each pore form a set. A word from 5,000 common English words is kept if all its letters come from the set. No two slices give the same words.',
        ],
        figure: 'bread-decode',
      },
      {
        title: 'Then the bread speaks',
        text: [
          'The fourteen words from that slice, ON to BELL, go in their order to GPT-3.5 with a few rules: keep the order, do not change the words, keep lines short, no title.',
          'In 2024, bringing a language model into art was in fashion, and I wanted to try it. It also fit the machine: one machine reads the bread, and another translates what it read for people. What it writes is a surprise to whoever pushed the slice in.',
          'At the start I also thought of other forms, a melody for one. But a melody needs to be continuous to sound good. Words are discrete, and so are the pores.',
          'The found words are set in capitals. OpenAI\'s text-to-speech reads the poem aloud, and it is printed on the spot, under the slice drawn in characters.',
        ],
        figure: 'bread-poem',
      },
      {
        title: 'Every slice, a different poem',
        text: [
          'At the exhibition on December 10, 2024, visitors pushed in their slices and took home their bread and its poem. The poems went up on a board, each with its slice.',
        ],
        media: [{ src: '/media/works/bread-reader/wall.webp', alt: 'Printed poems pinned to a board, each with the slice of bread it came from', caption: 'Poems from the show, each with its slice.' }, { src: '/media/works/bread-reader/show.webp', alt: 'The stand at the exhibition, in the dark: the poster Bread Is Data lit by a lamp, the machine with a slice in it, a bag of bread, and a visitor, face blurred, bending over the laptop', caption: 'The stand at the exhibition, December 10, 2024.' }],
      },
    ],
    info: [['Role', 'Concept, hardware, fabrication, software; solo'], ['Course', 'Waste Machines, Advanced Synthesis Options Studio, Carnegie Mellon School of Architecture'], ['Instructor', 'Daragh Byrne'], ['Year', 'Fall 2024'], ['Shown', 'Waste Machines exhibition, December 10, 2024'], ['Status', 'Shown working; the machine no longer exists'], ['Video', 'Watch the demo', 'https://youtu.be/qmIV9mdoruA']],
    process: [
      // where it starts: data and bread, both consumed, translated into each other
      { narrow: true, media: [{ src: '/media/works/bread-reader/process/consumption.webp', alt: 'Pen diagram: data and bread under the word Consumption, crossed by Translation, between digital and physical', caption: 'Data and bread, both consumed, translated into each other.' }] },
      // then two ideas from the parts brought back: a toaster for drives, then a reader for bread
      { media: [
        { src: '/media/works/bread-reader/process/data-toaster.webp', alt: 'Pen sketch: a toaster with hard drives in its slots, an LCD screen and a speaker, labelled DATA-TOASTER', caption: 'The first idea: a toaster for hard drives.' },
        { src: '/media/works/bread-reader/process/bread-reader-sketch.webp', alt: 'Pen sketch: a drive dock with a laser sensor on a rail, a bread slice, its data, and other forms like a poem or a melody, labelled BREADREADER', caption: 'Then a reader for bread, with a laser sensor on a rail.' },
      ] },
      // the first way to read, which failed
      { media: [{ src: '/media/works/bread-reader/process/sensor-boards.webp', alt: 'Two long green circuit boards with a sensor strip, taken out of a broken scanner', caption: 'The sensor boards from a broken scanner. They could not be hacked.' }] },
      // the way that worked: the toaster opened, and the plan for it
      { media: [
        { src: '/media/works/bread-reader/parts.webp', alt: 'The toaster taken apart on a workbench: its metal frame, black shell, base and lever parts', caption: 'The toaster, taken apart.' },
        { src: '/media/works/bread-reader/sketches.webp', alt: 'Five pen sketches of the hack: the shell lifted off, the base, foil sensor and button, a relay to the scanner, pulleys and rope', caption: 'My sketches of the hack, step by step.' },
      ] },
      // at the show: a touch starts it, the laptop runs it, the page comes out
      { narrow: true, media: [{ src: '/media/works/bread-reader/process/foil.webp', alt: 'A finger on the foil-wrapped lever of the machine, the laptop open beside it', caption: 'A finger on the foil starts a scan.' }] },
      { media: [
        { src: '/media/works/bread-reader/speak-1.webp', alt: 'The laptop at the show: the code on one side, the program running in the terminal below it', caption: '1. The program runs.' },
        { src: '/media/works/bread-reader/speak-2.webp', alt: 'A page opens beside the code: the slice drawn in characters, a poem under it, breadReader down the side', caption: '2. A page opens.' },
        { src: '/media/works/bread-reader/speak-3.webp', alt: 'Close on the page: four lines of a poem, SUPPLY in capitals', caption: '3. The poem, its found word in capitals.' },
      ] },
      { media: [{ src: '/media/works/bread-reader/printed.webp', alt: 'The finished page in the print dialog: the slice in characters and numbers, the poem beginning In the night, I find my SUPPLY, and breadReader down the side', caption: 'The page that goes to the printer.' }] },
    ],
  },
  risee: {
    title: 'Risee',
    icon: '/media/works/risee/app-icon-mac.png',
    reel: ['fig:risee-quick@.62', 'fig:risee-orbit', 'fig:risee-screen@1', 'icon@.42'], // the page's own figures, live
    years: '2025 – now',
    intro: 'A menu bar app for the text you select. Select words anywhere on your Mac, press ⇧⌥Space, and your actions appear in rings around them. What you look up stays on screen, so you see it again.',
    opening: ['risee-orbit', 'risee-screen'],
    hero: clip('hero', 'A sentence selected in an article; the quick panel opens beside it with its rings of actions and languages, and translates it'),
    sections: [
      {
        title: 'The idea',
        text: [
          'English is not my first language, and the same jobs came up every day: understand this paragraph, phrase that sentence better, remember this new word. In 2024 I made a set of Poe bots for them, each a prompt I wrote once: one for reading English, one for writing it, one for translating, and a few more later.',
          'Translation apps still looked words up on their own; a language model could read the whole sentence. But each bot lived in its own chat, and what I learned was scattered across them. I wanted my prompts on any text, wherever I came across it, and one place that kept what I had looked up.',
        ],
        figure: 'risee-idea',
      },
      {
        title: 'Every tool is an action',
        text: [
          'An action is a short prompt that tells Risee what to do with your text: translate, summarize, polish, explain, draft a reply, turn notes into an email. To add one, you write in a sentence what it should do.',
          'Each result shows the prompt behind it, and runs on the model you pick.',
        ],
        figure: 'risee-actions',
      },
      {
        title: 'Two rings around your words',
        text: [
          'Select text in any app and press ⇧⌥Space. The quick panel opens at the cursor with the text in it. Actions sit on the inner ring and languages on the outer, so you choose without looking away from the text.',
          'Translation apps ask for two languages, from and to. Risee asks for neither. During setup you pick your own language and the ones you are learning, and those fill the outer ring. Risee detects the language of the text and puts the likely one first: your own language when the text is in another, the ones you are learning when it is already in yours.',
          'The keyboard works the same on both rings. ⌥ and the arrow keys move along the actions, Return picks one and moves to the languages, Return again runs it, and Esc goes back. With a mouse, it is one click on each ring.',
          'The rings follow the edge of the box, so they fit a single word or a whole paragraph.',
        ],
        figure: 'risee-rings',
      },
      {
        title: 'See which words match',
        text: [
          'Select part of the original or the result, and the matching part lights up on the other side. In a translation you see which words became which; after a summary or a polish, where each part came from and what changed.',
          'A language model does the matching, so it works for every action, even when the words do not map one to one. One click saves the pair as a bookmark.',
        ],
        figure: 'risee-match',
      },
      {
        title: 'The eyes',
        text: [
          'The eye panel floats on screen with your latest words and phrases. Your own language is blurred, so you read the new word first, try to recall it, then hover to check.',
          'Drag it to an edge and it folds into a pair of eyes. Point at them and the words open again; move away and they fold back.',
        ],
        figure: 'risee-eyes',
      },
      {
        title: 'Less, each time',
        text: [
          'I have built Risee four times: an Electron prototype in March 2025, a Swift app that summer, Electron again in January 2026 to try the rings, and Swift again in December 2026, smaller and in the menu bar. With AI, rebuilding had become cheap, and I stopped trying to cover other platforms.',
          'Each version lost something. The Swift app sent review cards on a schedule, and an early build wrote me a story every day from the words I had just learned. Using them, I found that people wanted a handy tool that stays out of the way, not another task. The story idea became [Lifeo](work:lifeo).',
          'The Electron version had accounts and a server; the new one has neither. The source is public, you bring your own key and model, and your history stays on your Mac.',
        ],
        figure: 'risee-versions',
      },
    ],
    tryIt: {
      text: ['Risee is free. Download it from the site or install it with Homebrew. It needs a Mac with Apple silicon, macOS 14 or later, and your own API key.'],
      code: 'brew install --cask c-hri-sw-u/risee/risee',
      links: [{ label: 'Download', url: 'https://risee.gochris.work' }, { label: 'Source', url: 'https://github.com/c-hri-sw-u/Risee' }],
    },
    info: [
      ['Role', 'Design and development, solo'],
      ['Years', 'Spring 2025 – now'],
      ['Platform', 'macOS 14 or later, Apple silicon'],
      ['Status', 'Released December 2026; updates itself'],
      ['Code', 'Source-available', 'https://github.com/c-hri-sw-u/Risee'],
      ['Site', 'risee.gochris.work', 'https://risee.gochris.work'],
    ],
  },
  nightshift: {
    title: 'Nightshift',
    icon: '/media/works/nightshift/app-icon-mac.png',
    years: 'December 2026 – now',
    intro: 'A Mac app that puts two DJ decks in the notch, for whatever is already playing. Pick the app that is playing, such as Spotify, Apple Music or YouTube in a browser, and its sound goes through the decks, so you can scratch it, loop it and mix one song into the next.',
    opening: ['nightshift-screen'],
    reel: ['fig:nightshift-screen@1', 'fig:nightshift-touch@.5', 'icon@.42'], // the page's own figures, live
    hero: { src: '/media/works/nightshift/app-icon-mac.png', alt: '' }, // unused: the opening replaces it
    sections: [
      {
        title: 'The idea',
        text: [
          'I had long been curious about what DJs do. Then I watched Club Kid, where a ten-year-old boy who loves music becomes a DJ and picks the name Nightshift. DJing was not as far out of reach as I had thought, and I wanted to try it myself.',
          'But professional DJ software is hard to get into, and it wants music of its own, a library of tracks bought for it. Most of us already have our music, in the player we use every day, where all we can do is choose and skip. I wanted the decks where the music already was: something to play with while I work, and to bring out when friends come over.',
        ],
        figure: 'nightshift-idea',
      },
      {
        title: 'The trackpad is the record',
        text: [
          'Rest two fingers on the trackpad over a record and it stops. Swipe up and down, and it scratches. Lift them, and the motor brings it back up to speed.',
          'Two fingers on a trackpad already feel like a hand on a record, and every MacBook has one, so there is no controller to buy. The other hand is on the keys, as on a real deck: hold D or → to cut the sound, O to loop, Y to sync, B to backspin.',
        ],
        figure: 'nightshift-touch',
      },
      {
        title: 'Out of the notch',
        text: [
          'The decks live in the notch. Rest the pointer on it and they drop down; move away and they tuck back in. A Mac without a notch gets a small island in the same place.',
          'Closed, the notch still shows what is going on: on the left a record turning with the song, on the right the level, or how long until the deck comes in. It is always there, so I can play a little at any moment.',
        ],
        figure: 'nightshift-notch',
      },
      {
        title: 'It borrows one app\'s sound',
        text: [
          'Pick the app that is playing, and macOS hands its sound to Nightshift and mutes the original. The decks play it through a mixer and out to your speakers. Pause the player and the decks pause with it.',
          'There is no virtual sound card to install and no new player to learn: the music stays in the app and the library you already have. The last four minutes stay in memory, and are never saved or sent.',
        ],
        figure: 'nightshift-tap',
      },
      {
        title: 'A minute behind',
        text: [
          'Nightshift began as a scratch tool. Two days in, I learned that mixing, one song into the next, is the core of a DJ\'s work, and mixing became where the app starts.',
          'A player hands over one song at a time, and a mix needs two. So the decks play a minute behind the player. When the player moves on, the next song waits on the other deck at its first beat, while the first still has its last minute to play. That minute is the time to mix.',
          'Because the next seconds are already in memory, a deck can run faster than the player, and the beats can be lined up: SYNC matches the tempo, and the waveforms show a drop before you hear it. If you do nothing, the next deck starts by itself when the song ends.',
        ],
        figure: 'nightshift-minute',
      },
    ],
    tryIt: {
      text: ['Nightshift is free and open source. Try the decks in your browser first, with a short tour of a first mix. On a Mac, download it or install it with Homebrew; it needs macOS 14.2 or later.'],
      code: 'brew install --cask c-hri-sw-u/nightshift/nightshift',
      links: [{ label: 'Try it in your browser', url: 'https://nightshift.gochris.work' }, { label: 'Download', url: 'https://github.com/c-hri-sw-u/Nightshift/releases/latest' }],
    },
    info: [
      ['Role', 'Design and development, solo'],
      ['Years', 'December 2026 – now'],
      ['Platform', 'macOS 14.2 or later'],
      ['Status', 'Released December 2026; updates itself'],
      ['Made with', 'Swift, SwiftUI and Core Audio'],
      ['Code', 'Open source, GPL 3.0', 'https://github.com/c-hri-sw-u/Nightshift'],
      ['Site', 'nightshift.gochris.work', 'https://nightshift.gochris.work'],
    ],
  },
};
