// The new long work pages, one scroll each, after humansize's: an intro and a hero, the idea, a few sections (one design
// decision each), how to try it, and the info. Drafted from the outline in map-facts.ts; every sentence must stand on
// that work's fact card. Shown only in the lab for now, at /lab/a/works/<id> and /lab/b/works/<id>.
export type Media = { src: string; poster?: string; alt: string; caption?: string; phone?: boolean; bare?: boolean; small?: boolean; tiny?: boolean }; // phone: an iPhone screen, shown in the iPhone's own frame; bare: no card behind, square corners (a picture with see-through gaps); small: this one picture at the text's width; tiny: this one picture smaller still, about half the text's width
export type PageSection = { title: string; text: string[]; media?: Media[]; mediaAfter?: number; mediaRows?: number[]; mediaLast?: number; mediaNarrow?: boolean; figure?: 'risee-idea' | 'risee-actions' | 'risee-rings' | 'risee-match' | 'risee-eyes' | 'risee-versions' | 'nightshift-idea' | 'nightshift-touch' | 'nightshift-minute' | 'nightshift-tap' | 'nightshift-notch' | 'bread-decode' | 'bread-slices' | 'bread-scanner' | 'bread-poem' | 'justjazz-band' | 'justjazz-keys' | 'justjazz-answers' | 'justjazz-form' | 'justjazz-iterate' | 'justjazz-details' | 'justjazz-model' | 'bold-shapes' | 'bold-fix' | 'bold-beta' | 'bold-look' | 'bold-ai' | 'banana-fit' | 'banana-steps' | 'banana-shapes' | 'banana-case' | 'banana-ring' | 'piko-arms' | 'piko-taps' | 'piko-system' | 'witness-rooms' | 'witness-memory' | 'witness-capture' | 'witness-tiers' | 'witness-profile' | 'playground-spark' | 'playground-context' | 'playground-community' | 'playground-build' | 'playground-run' }; // figure: drawn in code, shown in place of media
// In a section's text, [label](work:id) links to another work: its new long page where there is one, else its page.
export type WorkPage = {
  title: string;
  // What the map's reel shows, the first as the cover: pictures (animated ones too), or 'fig:<name>', a figure drawn
  // in code, live on the reel (the map page lists which), or 'icon', the page's app icon, unframed. {style} in a
  // picture's path becomes a or b. '…@1.2' sets a picture's size by hand (else its place in the list decides: the
  // cover 1, then .9, .82…; its shape does the rest).
  reel?: string[];
  thumb?: string; // the map's small picture, when the reel's first still would not say what the work is ({style} as in the reel)
  icon?: string; // the app's own icon as it ships (on macOS: the rounded square with its margin), above the title
  years: string;
  intro: string;
  hero: Media;
  // Pictures drawn in code that open the page, in order, in place of the hero: the concept, then the product in use.
  opening?: ('witness-log' | 'bold-devices' | 'bold-wall' | 'risee-orbit' | 'risee-screen' | 'nightshift-screen' | 'justjazz-stage')[];
  sections: PageSection[];
  tryIt?: { text: string[]; code?: string; links: { label: string; url: string }[] };
  info: [string, string, string?][]; // label, value, link
  // After the info, as humansize's Process: how it was made, told in rows. A row of one is wide, or narrow if said;
  // two or three side by side when they tell one thing.
  process?: { media: Media[]; narrow?: boolean }[];
};

const R = '/media/works/risee';
const B = '/media/works/banana-exoskeleton';
const AH = '/media/works/aurora-house';
const T1 = '/media/works/glance-t1';
const VT = '/media/works/vive-towers';
const HM = '/media/works/hill-making';
const clip = (name: string, alt: string, caption?: string): Media => ({ src: `${R}/site/${name}.mp4`, poster: `${R}/site/${name}-poster.jpg`, alt, caption });

export const pages: Record<string, WorkPage> = {
  // From the old page's wording and the old site's pictures; nothing new drawn.
  'hill-making': {
    title: 'Hill Making',
    reel: [`${HM}/painting.webp@1.2`, `${HM}/trees.webp@.6`, `${HM}/stone.webp@.6`], // the painting with its glowing rock; a generated tree; the sensing stone taken apart
    years: 'Fall 2023',
    intro: 'A piled stone hill that feels with you. Stones that read your skin and pulse, and answer with pieces of a landscape painting, in light and sound around you.',
    hero: { src: `${HM}/painting.webp`, alt: 'A Chinese landscape painting in grey, with a glowing green rock at its centre' },
    sections: [
      {
        title: 'My favourite place as a child',
        text: [
          'As a child, a stone hill in the park was my favourite place. I wandered up and down the rocks, through high platforms and caves, getting lost and then suddenly finding my way. For the old garden owners, who walked their gardens alone, these hills were where feelings could be let out.',
        ],
      },
      {
        title: 'Five kinds of space',
        text: [
          'I broke the hills down into five kinds of space: cave, gorge, cliffside, tunnel and platform. Each asks for its own behaviour. In a cave you explore, rest, seek help or sit still; along a gorge or a cliffside you stroll and climb; on a platform you talk, show off and help others. Landscape painters drew the same spaces, and each carries a motif: the cave a womb, the gorge the sky, the cliffside migration, the tunnel connection, the platform achievement.',
          'So a walk through a hill is a run of feelings as much as of spaces, and those feelings are what the stones listen for.',
        ],
        media: [{ src: `${HM}/types.webp`, alt: 'A table of the five spaces: a photo of each in a Suzhou or Yangzhou garden, a diagram of what people do there, a landscape painting of it, and its motif', caption: 'Each space: a real one, what people do in it, a painting of it, and its motif.' }],
      },
      {
        title: 'A stone that reads how you feel',
        text: [
          'Inside the Sensus Stone, GSR and PPG sensors on an Arduino measure your skin and pulse, and a small model sorts the signal into burnout, stress, calmness or stimulation.',
        ],
        mediaRows: [1, 1],
        media: [
          { src: `${HM}/stone.webp`, alt: 'The stone’s parts laid out, and an exploded diagram with a pulse sensor, LED ring, conductor plate and Arduino' },
          { src: `${HM}/test.webp`, alt: 'From raw signal to pre-processing to a small classifier with four feelings, above a photo of the stone wired to a laptop', caption: 'The stone, and testing it with a laptop.' },
        ],
      },
      {
        title: 'Each feeling answers with a piece of a painting',
        text: [
          'Each feeling calls up one element of a landscape painting, as generated visuals and music around you. Mountains broaden the heart, for burnout; clouds let thoughts drift, for stress; water stills the heart, for calm; trees bring sprouting minds, for stimulation. TouchDesigner makes the images; ChatGPT and Stable Audio make the sound.',
        ],
        mediaRows: [1, 2],
        media: [
          { src: `${HM}/cave.webp`, alt: 'Generated light thrown on the rock wall of a cave' },
          { src: `${HM}/trees.webp`, alt: 'A white tree grows in the dark' },
          { src: `${HM}/clouds.webp`, alt: 'A hand reaches into drifting clouds of light', caption: 'Generated light in the cave: trees, and clouds.' },
        ],
      },
      {
        title: 'Strangers in the same cave',
        text: [
          'When two visitors touch the stones, their music and visuals overlap. A space that once held one person’s feelings becomes a way to meet.',
          'I installed it in a real stone hill, and filmed it there: the demo is linked below.',
        ],
        media: [{ src: `${HM}/visit.webp`, alt: 'A storyboard: visitors touch the stones, and two strangers end up talking' }],
      },
    ],
    info: [['Role', 'Research, design and prototyping, solo'], ['Type', 'Personal project'], ['Tools', 'Arduino, GSR and PPG sensors, TouchDesigner, ChatGPT API, Stable Audio'], ['Year', 'Fall 2023'], ['Video', 'Watch the demo', 'https://www.youtube.com/watch?v=L9DkcnfT-aA']],
  },
  // A light page, like Aurora House: the old page's wording and pictures, nothing new drawn.
  'vive-towers': {
    title: 'Vive Towers',
    reel: [`${VT}/tower.webp@1.2`, `${VT}/garden.webp@.62`, `${VT}/spaces.webp@.62`], // the tower in its lattice; residents farming between towers; the spaces hung between them
    years: 'Fall 2022',
    intro: 'Towers left unfinished across China, and the people who moved in anyway. A speculative design for 2030, in which they finish the city themselves.',
    hero: { src: `${VT}/tower.webp`, alt: 'A concrete tower wrapped in a soft, see-through lattice with gardens and platforms' },
    sections: [
      {
        title: 'Towers the money never finished',
        text: [
          'Across China, towers stand unfinished, their money run dry. Some buyers moved in anyway, with no doors or windows, no water, power or gas. They wash with rainwater, light their rooms with battery lamps, farm the empty lots and cook together.',
        ],
        media: [
          { src: `${VT}/garden.webp`, alt: 'Residents digging a vegetable plot between the towers' },
          { src: `${VT}/window.webp`, alt: 'A resident by a window boarded with wooden planks', caption: 'City of Ecstasy (别样幸福城), one of the best known.' },
        ],
      },
      {
        title: 'A city its people finish',
        text: [
          'In 2030, an experiment lets them finish the city themselves. Digital nomads, remote workers, artists and farmers move in and run it together, as a decentralized autonomous organization.',
        ],
        media: [{ src: `${VT}/story.webp`, alt: 'A comic: a resident spends a token on an emergency exit, and a soft structure grows between the towers for a party' }],
      },
      {
        title: 'Grown like slime mould',
        text: [
          'The structure grows like slime mould, where people need it. Sensors and residents’ profiles suggest a space; residents propose their own; others agree by spending tokens. Nothing is built until enough of them agree.',
        ],
        media: [{ src: `${VT}/growth.webp`, alt: 'From the original elevation to hubs, sensors and seeds; a flow from residents’ data to proposals and a consensus vote; then the needs mingle, a slime mould simulation runs, and its trail becomes the dynamic spaces', caption: 'From a standard tower to the spaces grown on it.' }],
      },
      {
        title: 'Everything the towers never got',
        text: [
          'A theater, an auditorium, sky restaurants, a vertical farm, a school, a playground, even a small theme park, hung between the towers in a lattice of soft, see-through panels that keeps adjusting.',
        ],
        media: [{ src: `${VT}/spaces.webp`, alt: 'Four elevations of the towers, wrapped in a lattice that holds a theater, farms, restaurants, classrooms and a playground' }],
      },
      {
        title: 'A lattice that keeps adjusting',
        mediaNarrow: true,
        text: [
          'The lattice is a flexible, transparent material, with panels and connectors that change their angle and shape, so it has no fixed centre or edge. Radar and sensors read the weather and the residents, and it adjusts to them.',
        ],
        media: [
          { src: `${VT}/lattice.webp`, alt: 'Close-ups of the lattice: transparent nodes and panels that turn, a column of panels facing incoming radar, and arms that adjust where they meet a pipe', caption: 'The lattice: its material and form, what moves it, and what it is for.' },
        ],
      },
    ],
    info: [['Role', 'Design, solo'], ['Type', 'Personal project'], ['Year', 'Fall 2022']],
  },
  // A light page (map-scores.ts: detail 'light'): the opening clip, a short intro, the info, and the old page's
  // animation of the case's versions as the process. No sections: Chris wants no process text.
  't1': {
    title: 'T1',
    reel: [`${T1}/open.webp@1.2`], // only the opening clip, as an animated webp (the reel shows no video)
    years: 'Summer 2024',
    intro: 'An earphone case with a screen and a face, and a magnetic dock that turns it into a small robot on the desk. A concept for AI earphones, from my design internship at Glance.',
    hero: { src: `${T1}/open.mp4`, poster: `${T1}/open-poster.jpg`, alt: 'A grey earphone case with a screen showing a smiling face and a song; its lid slides open and the earbuds come out' },
    sections: [],
    info: [['Role', 'Design intern: concept, interaction and form'], ['Company', 'Glance'], ['Year', 'Summer 2024'], ['Status', 'Concept']],
    process: [{ narrow: true, media: [{ src: `${T1}/iterations.webp`, alt: 'Four versions of the case, one after another: the screen and buttons move until the screen stands upright on one side', caption: 'The case, version by version.' }] }],
  },
  // A short page: an architecture-school project (map-facts.ts, 'aurora-house'), told in the old page's words.
  'aurora-house': {
    title: 'Aurora House',
    reel: [`${AH}/house.webp@1.6`, `${AH}/ar.webp@.7`, `${AH}/team.webp@.62`], // the house; the facade through AR; the team on the bare foundation
    years: '2021 – 2022',
    intro: 'Two zero-energy homes and a courtyard, for Solar Decathlon China 2021. The design came from Denmark; the pandemic kept its designers away, so we adapted it and built it ourselves, in under 20 days.',
    hero: { src: `${AH}/house.webp`, alt: 'Aurora House: a timber-clad house under a slatted roof, a field of orange flowers in front' },
    sections: [
      {
        title: 'Without the designers',
        text: [
          'My school, Soochow University, joined the Technical University of Denmark for Solar Decathlon China 2021. They drew the first design. Then the pandemic kept them from coming to China, and we had to adapt the design to China and build it on our own.',
        ],
        media: [{ src: `${AH}/team.webp`, alt: 'Seen from above, the team waves from a bare concrete foundation', caption: 'Our team on the foundation, before the modules arrived.' }],
      },
      {
        title: 'Two homes from a factory',
        text: [
          'Two homes, of 80 and 60 m², are joined by a 35 m² courtyard under a bamboo roof. Two technical cores serve the kitchens and baths with water, power and heating. The square plans use space well and keep energy and transport costs low.',
          'The homes are steel modules, made in a factory with their insulation and pipes already inside, and no wider than a truck can carry: 3.6 m. Four trucks brought the whole structure.',
        ],
        media: [{ src: `${AH}/system.webp`, alt: 'Module design with two technical cores, and the structure: cast-in-situ foundation, steel modules, bamboo roof', caption: 'The modules, the two cores, and the structure.' }],
      },
      {
        title: 'Up in under 20 days',
        text: [
          'The modules were made in factories in July 2021. On site, they were hoisted on August 24 and 25; the bamboo facade went on by September 3, the roof trusses by September 4, the solar panels on September 6, and ventilation and heating two days later. Interior and landscape followed the next summer, before the competition.',
        ],
        media: [{ src: `${AH}/steps.webp`, alt: 'The construction in nine steps, July 2021 to August 2022, each with a drawing and two site photos', caption: 'From the factory to the finished house, July 2021 to August 2022.' }],
      },
      {
        title: 'AR showed where every tile went',
        text: [
          'Our team designed the facade: bamboo tiles at five angles, from 15° to 75°, mostly for how it looks, and also for how it performs. Building it meant checking the drawings for every tile. Through a HoloLens 2, the model lay over the wall, each tile coloured by its angle, so no one had to measure, mark or look up a drawing.',
          'On the bamboo roof, the same overlay showed where the build had drifted from the design, by over ten centimetres in places, before the error could add up.',
        ],
        media: [{ src: `${AH}/ar.webp`, alt: 'A facade seen through AR, tiles overlaid in green, red and purple by angle, as two workers install them', caption: 'Assisted construction with AR, on a HoloLens 2.' }],
      },
      {
        title: 'A year later, the competition',
        text: [
          'We put the house up in summer 2021; the pandemic pushed the competition to August 2022. The house passed the 48-hour zero-energy challenge and won an Excellence Award for its overall score. I led the interior design group, and was named Best Future Designer and an Outstanding Participant Student.',
        ],
        media: [{ src: `${AH}/awards.webp`, alt: 'Three trophies: 48 Hours Zero Energy Challenge, Overall Scores Excellence Award, Best Future Designer', caption: 'The team’s two awards, and mine.' }],
      },
    ],
    info: [['Role', 'Led the interior design group; worked on the plan, details, facade, construction and procurement'], ['Team', 'Soochow University with the Technical University of Denmark'], ['Competition', 'Solar Decathlon China 2021, Zhangjiakou, Hebei'], ['Instructors', 'Dr. Wang Sining, Dr. Han Dongchen'], ['Years', 'Built in 2021, judged in August 2022']],
  },
  // Draft: the figures are being made one by one (outline in map-facts.ts, 'banana-exoskeleton'). Text from the outline.
  'banana-exoskeleton': {
    title: 'Banana Exoskeleton',
    years: 'Spring 2025',
    intro: 'A 3D-printed case that bends to fit the banana inside. Banana cases come in one shape; bananas do not. For a course at Carnegie Mellon in spring 2025, I collected 1,382 banana shapes, sorted them into six kinds, and bent a compliant ring to fit three of them.',
    hero: { src: `${B}/hero.webp`, alt: 'An orange 3D-printed case of ribs and spines wrapped around a ripe banana' },
    reel: [`${B}/hero.webp@1.2`, `${B}/dataset.webp@.8`, 'fig:banana-fit@.55', 'fig:banana-case@.6'], // in the order of the work: the case on a real banana; the dataset played fast (an animated webp, its blue ground cut away: the reel shows no video); the ring fitting short and straight bananas; from lines to ribs, three in one; the last two live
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
  // Draft: the whole page first, the figures to come (outline in map-facts.ts, 'bold'). Until then the sections show the
  // app's own screenshots from its site (BOLD-website/img/shots), dark in A and light in B.
  'bold': {
    title: 'BOLD',
    icon: '/media/works/bold/app-icon.png',
    years: 'December 2026 – now',
    intro: 'An iPhone app for boulderers, in progress. Recording a problem takes one photo at the wall; it comes back as a 3D wall, to keep after the gym resets it and to study the way a setter would.',
    hero: { src: '/media/works/bold/duo.webp', alt: '' }, // unused: the opening replaces it
    opening: ['bold-devices'],
    sections: [
      {
        title: 'The idea',
        text: [
          'I boulder and I am learning to set. The best lessons in setting are the problems on the wall, and each one lasts a few weeks before the gym resets it. What I kept was a photo in my camera roll: flat, from one side, with the angle of the wall gone, and the angle changes a route a great deal.',
          'I wanted recording a problem to be easy enough to do for every one I climb, and what I keep to be the problem itself, in 3D, to study hold by hold.',
        ],
        figure: 'bold-shapes',
      },
      {
        title: 'Marker over grey',
        text: [
          'I tried hand-drawn art, glass buttons and realistic photos, and side by side they did not belong together. Marker over grey did. What is real stays grey: the holds, the wall. What I add is marker: the route, the beta, a send.',
        ],
        figure: 'bold-look',
      },
      {
        title: 'For climbing route collectors',
        text: [
          'After a send, I take one photo from the mat. The camera checks three things first: the whole route is in, the phone is upright, there is light. Then I tap one hold, and the phone finds every other hold of its colour, offline, in a few seconds.',
          'Colour alone gets some of it wrong. Two holds that touch come out as one, a shadow splits one into three, chalk and mats pass for holds. So I fix it with a few strokes: paint across pieces to join them, draw a dashed loop to cut one out, erase what is not a hold. The outline does not need to be exact, only right in count, because each hold\'s shape comes from a library of hold shapes. I set the height and the angle, and a rough 3D route is there at once, without signal.',
          'My first try, in summer 2025, used conventional computer vision: FastSAM to cut the photo into regions, k-means to group them by colour. It worked on one photo and broke on the next, with another phone, other light, another gym. I started again in December 2026 around an agent, because an agent can try another way, check it against the photo, and try again.',
          'Once the phone has made the rough route, an agent on a server rebuilds it hold by hold. It redraws each outline from my picks, has a small model name the kind of hold, fits every shape of that kind by outline, shading, shadow and chalk, and asks for a photo from the side when it cannot tell. In my tests the small model named the right kind 19 times in 24 but the exact shape only 11, so it names the kind and a program picks the shape; a short list kept the right one 22 times in 24.',
        ],
        mediaAfter: 1, // the camera, after the paragraph that walks through it
        figure: 'bold-fix', // the three fixes, drawn on the first wall's holds, after the paragraph about fixing
        media: [
          { src: '/media/works/bold/shots/camera-{style}.jpg', alt: 'The camera on a climbing wall, with three checks: the whole route in, the phone upright, enough light', phone: true },
        ],
      },
      {
        title: 'Record the routes, recall your sessions',
        text: [
          'Each route is a 3D wall at its real angle, the holds at their real size, the start and top taped in the grade\'s colour, as in the gym. It keeps the gym, the area, who set it, the colour and the day. I can turn it and look from the side, long after the wall is stripped.',
          'Each visit is a session on the route\'s timeline, so I can see when I first tried it, how many times I came back, and the day it went.',
        ],
        media: [
          { src: '/media/works/bold/shots/route3d-{style}.jpg', alt: 'A route as a 3D wall, its holds in colour, with its grade, gym and day below', phone: true },
          { src: '/media/works/bold/shots/details-{style}.jpg', alt: 'The route details: grade, gym, area, setter, hold colour, wall colour, the day it was added and the day it was sent, 11 holds', phone: true },
          { src: '/media/works/bold/shots/sessions-{style}.jpg', alt: 'The sessions as a timeline, newest on top: scanned, two sessions not yet, then sent on the third', phone: true },
        ],
      },
      {
        title: 'Read it like a setter',
        text: [
          'I tap a hold to see which shape it is, picked from the library, or choose another. Then I draw the beta on the wall. A pen stroke is dropped onto the real surface and stored in wall coordinates. An arrow holds on to two holds and arches off the wall, like the path of a move. A note pins to one point and always faces me.',
          'A setter builds a problem from holds and the moves between them, so that is how I want to study one. Beta belongs on the holds; drawn over a photo, it no longer lines up once the view turns.',
        ],
        figure: 'bold-beta',
      },
      {
        title: 'Climbing that adds up',
        text: [
          'Over the year the sends add up. Stats shows how often I really climb, which grades I climb most, and how far the next grade is.',
          'Every send is worth showing, so the app makes each one a card to share.',
        ],
        mediaAfter: 1, // Stats under its paragraph, then the send and its card under the paragraph on sharing
        mediaRows: [2, 2],
        mediaLast: 1,
        media: [
          { src: '/media/works/bold/shots/year-{style}.jpg', alt: 'Stats: 88 routes this year, a mountain range with a peak a month, and a calendar with a shoe on each day climbed', phone: true },
          { src: '/media/works/bold/shots/grades-{style}.jpg', alt: 'Stats: V6 hardest sent so far on a staircase of grades, and how many routes at each grade, mostly V2', phone: true },
          { src: '/media/works/bold/shots/share-{style}.jpg', alt: 'The card to share, the route as a 3D wall, with its grade, gym and day', phone: true },
          { src: '/media/works/bold/shots/share-photo-{style}.jpg', alt: 'The same card on the Photo tab: the route drawn in marker over its photo', phone: true },
        ],
      },
      {
        title: 'Ask your own AI about your climbing',
        text: [
          'BOLD keeps the context: every route in 3D, its holds and grades, the sessions and the notes. I connect it once to the assistant I already use, read only over MCP, and ask there. My climbing stays in BOLD; the thinking happens in the app I choose.',
        ],
        figure: 'bold-ai',
      },
    ],
    thumb: '/media/works/bold/thumb-{style}.webp', // the home screen on the Duo in its frame, centred on a clear 4:3 so the map's crop leaves it whole (the stones alone do not say it is an app)
    reel: ['fig:bold-devices@1', '/media/works/bold/look/stones.png@.6', 'icon@.42'], // the home screen on an iPhone and an iPhone Duo; the look, other grey holds with marker (the site's hero stones, not the home screen's); the icon
    info: [['Role', 'Design and development, solo'], ['Years', 'December 2026 – now'], ['Platform', 'iPhone, iOS 18 or later; foldables too'], ['Status', 'In progress; not yet installable'], ['Made with', 'SwiftUI, three.js, Node, Python'], ['Code', 'Private'], ['Site', 'bold.gochris.work', 'https://bold.gochris.work']],
  },
  // Draft: real recordings and photos first; figures in code to come, asked about before drawing (outline in map-facts.ts, 'piko').
  'piko': {
    title: 'Piko',
    reel: ['/media/works/piko/apart.webp@1', '/media/works/piko/caught-reel.webp@.8', '/media/works/piko/happy-reel.webp@.5'], // the puppet beside its skeleton; caught scrolling, worn; happy clapping (both animated webps: the reel shows no video)
    years: 'Spring 2025',
    intro: 'Piko is a koala that sits on your chest and notices when you start doomscrolling. It wiggles, makes a small sad sound, and waits for your excuse. A team prototype for a course at Carnegie Mellon in spring 2025; I led the team of four and built its body.',
    hero: { src: '/media/works/piko/apart.webp', alt: 'Piko laid out on a wooden table: the koala hand puppet, a power bank, and the white printed skeleton with its camera, computers and cables', caption: 'The puppet, the power bank, and the skeleton that goes inside.' },
    sections: [
      {
        title: 'The idea',
        text: [
          'Three things were in the air that year. Wearable devices had been imagined for decades, yet the Apple Watch had looked almost the same for ten years. AI companions were the craze, and most were played with for a week, then left on a shelf. Labubu was everywhere, but it does not know who you are.',
          'Put together: a companion worn on the body is closer to you and with you all day. It senses more, so it can help with more and read the moment better. A wearable device, an AI companion and a fashion item, in one.',
        ],
        mediaNarrow: true, // two tall sketches: at the text's width
        media: [
          { src: '/media/works/piko/concept-1.webp', alt: 'A found photo of a person in profile, with a shaggy orange creature scribbled on the shoulder', caption: 'Early sketches: a creature on the shoulder.' },
          { src: '/media/works/piko/concept-2.webp', alt: 'A found photo of a person taking a mirror selfie, with a black furry creature scribbled on the chest' },
        ],
      },
      {
        title: 'It catches you doomscrolling',
        text: [
          'A camera under its chin looks down at your hands. When a hand stays near a phone for two or three seconds, Piko shakes and makes a sad sound.',
          'Tap its head and give your excuse in five seconds; Gemini judges it, strictly or not. A good reason gets a shy nod and thirty seconds of peace; a bad one, more anger. Three sad answers in a row, and it sends a kind note instead.',
          'Screen-time limits and notifications are easy to wave away. A creature you wear answers with feelings, not numbers, and it does not judge.',
        ],
        mediaNarrow: true, // one square photo: at the text's width
        media: [
          { src: '/media/works/piko/fan-1.webp', alt: 'Looking down at Piko on a chest: the koala\'s face, and the small camera under its chin', caption: 'The camera sits under its chin.' },
        ],
      },
      {
        title: 'One tap to talk, two for quiet',
        text: [
          'It works on a desk or on you. One tap: talk to it. Two taps: quiet mode, where it still notices, but only sends a note to your phone. One tap there shares your news, and it claps if the news is good.',
          'Among people, a koala shaking on your chest is too much. Quiet mode keeps it useful without making a scene.',
        ],
        figure: 'piko-taps',
        mediaNarrow: true, // one square photo: at the text's width, not the wide one
        media: [
          { src: '/media/works/piko/fan-6.webp', alt: 'Side view of Piko hanging on a black cord on a student\'s chest', caption: 'Worn on a cord, like a necklace.' },
        ],
      },
      {
        title: 'Four moods, four sounds',
        text: [
          'I designed its moods and its behaviors: a curious tilt of the head, happy clapping, a shy greeting, an angry shake, each with its own sound, played low. My teammates scripted them into each moment.',
          'It has no face that moves and, most of the time, no words. The head, the arms and a sound have to say everything.',
        ],
        media: [
          { src: '/media/works/piko/mood-1.mp4', poster: '/media/works/piko/mood-1-poster.jpg', alt: 'Piko on a desk, tilting its head, curious', caption: 'Curious.' },
          { src: '/media/works/piko/mood-2.mp4', poster: '/media/works/piko/mood-2-poster.jpg', alt: 'Piko on a desk, clapping its arms, happy', caption: 'Happy.' },
          { src: '/media/works/piko/mood-3.mp4', poster: '/media/works/piko/mood-3-poster.jpg', alt: 'Piko on a desk, turning its head and waving, shy', caption: 'Shy.' },
          { src: '/media/works/piko/mood-4.mp4', poster: '/media/works/piko/mood-4-poster.jpg', alt: 'Piko on a desk, shaking its head and arms, angry', caption: 'Angry.' },
          { src: '/media/works/piko/caught.mp4', poster: '/media/works/piko/caught-poster.jpg', alt: 'A student scrolls a phone with Piko worn on the chest; the koala wiggles, and the phone goes down', caption: 'Caught scrolling.' },
        ],
        mediaRows: [4, 1],
      },
      {
        title: 'A skeleton inside a puppet',
        text: [
          'I chose a koala because it is cute, and a hand puppet because the hand already has a way in: no holes to cut.',
          'I designed and 3D-printed the skeleton inside, every part over and over: fitting the koala and the electronics, joining the parts, holding the gears so they turn and mesh, opening it easily for repairs, strong but light, and printed in a direction that does not snap.',
          'It had to move its head and arms, hold two small computers, and survive being worn and opened every day.',
        ],
        figure: 'piko-arms',
        mediaAfter: 2, // the skeleton and its parts, after the paragraph on designing it; the arms after
        media: [
          { src: '/media/works/piko/skeleton.webp', alt: 'The assembled skeleton, rendered on black: the head on top, the arms on their track, the frame for the computers below', caption: 'The skeleton.' },
          { src: '/media/works/piko/parts.webp', alt: 'Rendered parts on black: generations of printed pieces laid out, and the skeleton pulled apart', caption: 'Its printed parts, and the skeleton apart.' },
        ],
      },
      {
        title: 'Two tiny computers',
        text: [
          'One Raspberry Pi Zero hears, sees and talks to Gemini; the other moves the head and arms, because sound and servos clashed on one board. The camera\'s frames go to a laptop to find the phone, since the Pi was too slow.',
          'The limits of a semester show: cloud calls add delay, the camera is always on, and free conversation was cut for time.',
        ],
        figure: 'piko-system',
        media: [{ src: '/media/works/piko/dataset.webp', alt: 'A grid of dark photos of a hand holding a phone, seen from above, each phone boxed', bare: true, caption: 'What the laptop learned from: hands holding phones, seen from where Piko sits, each phone boxed.' }],
      },
    ],
    info: [['Role', 'Team lead: concept, hardware, skeleton design and printing, servos and taps, moods and behaviors'], ['Team', 'Ashveen Banga, Leo Liu, Narayan Ashanahalli'], ['Course', 'Building User-Focused Sensing Systems, Carnegie Mellon University'], ['Instructors', 'Mayank Goel, Yuvraj Agarwal'], ['Year', 'Spring 2025'], ['Video', 'youtu.be/TZLEKZw-F2s', 'https://youtu.be/TZLEKZw-F2s']],
    process: [
      { narrow: true, media: [{ src: '/media/works/piko/fitting.webp', alt: 'A hand holds a small camera board under the koala puppet\'s chin, on a desk with a battery case and a laptop', caption: 'Fitting the camera under its chin.' }] },
      { media: [
        { src: '/media/works/piko/fan-3.webp', alt: 'A student laughs at a desk, holding up Piko over a phone' },
        { src: '/media/works/piko/fan-4.webp', alt: 'A student takes a selfie with Piko' },
        { src: '/media/works/piko/fan-5.webp', alt: 'A student dances with arms raised, Piko on the chest' },
      ] },
    ],
  },  'space-self-log': {
    title: 'Witness',
    reel: ['fig:witness-log@1', '/media/works/space-self-log/device-side.webp@.6', 'fig:witness-rooms@.8'], // a day of its log replayed; the iPhone on its mount; the rooms of the study, by count and by activity
    years: 'Spring 2026',
    intro: 'Witness lets a personal AI agent see the physical world. An iPhone on my chest took frames through the day, and the agent learned my habits from them, rightly and wrongly. My master\'s thesis at Carnegie Mellon, spring 2026, built and lived with alone.',
    hero: { src: '/media/works/space-self-log/frame.webp', alt: 'A blurred frame from the chest camera' },
    opening: ['witness-log'],
    sections: [
      {
        title: 'The idea',
        text: [
          'In early 2026, personal agents like OpenClaw took off. They ran on your own computer and came to know you bit by bit as you chatted with them, yet all they knew of you was your digital life: what you typed, your inbox, your calendar, your files. Nothing I typed said that my coffee goes cold once I start working.',
          'OpenClaw kept what it knew about you in plain markdown files, and read them before it acted. By then, vision models could turn a photo into a few sentences. So anything that could write a note could teach it: sight could be added without rebuilding the agent.',
        ],
        figure: 'witness-memory',
      },
      {
        title: 'An iPhone on my chest',
        text: [
          'An off-the-shelf iPhone 13 on a neck mount, running a capture app I wrote in Swift. I wore it on my head first. It saw what I looked at, but I never forgot it was there. On my chest it saw a little less, and I stopped noticing it.',
        ],
        mediaNarrow: true,
        media: [
          { src: '/media/works/space-self-log/device-side.webp', alt: 'The iPhone on a grey neck mount, from the side', caption: 'The iPhone on its neck mount.', tiny: true },
        ],
      },
      {
        title: 'It looks again when something changes',
        text: [
          'Motion and sound tell the camera when to pay attention. At a still desk it takes a frame every twelve seconds; when I stand up or someone speaks, every two, then it eases back. Of each scene it keeps only the sharp, different frames.',
        ],
        figure: 'witness-capture',
      },
      {
        title: 'Thousands of frames become one page',
        text: [
          'A vision model writes a note for each scene. Through the day the notes are folded into insights, and every so often the insights are summarized, on their own, into a profile of me. The agent reads them at the start of every chat, searches them when I ask, and on a schedule speaks first.',
          'I lived with it for three weeks: one to tune it, two to simply wear it. It kept 157 hours of frames, March 22 to April 30, 2026.',
        ],
        figure: 'witness-tiers',
      },
      {
        title: 'Where my life happens',
        text: [
          'Mapped on the plan of my apartment: mostly the desk, then the kitchen; the dining table and the living room sat nearly empty. Trained as an architect, I had never had this map: a home as it is lived in, not as it was drawn.',
        ],
        figure: 'witness-rooms',
      },
      {
        title: 'What living with it taught me',
        text: [
          'It noticed things I had never put into words. My drink follows my work: espresso when I switch to design, tea while I read logs. I set a cup by the keyboard, then forget it until I stop. Late at night: desk, kitchen, a snack, a drink, back to the desk.',
          'One afternoon I was gone for hours. When I came back, it asked if I had been climbing. I had not said a word; it put together the gap in its record, the rhythm of my weeks and the climbing questions I had once asked it. It was right.',
          'Another day it messaged me that I was cleaning the refrigerator coils. I was only reorganizing my fridge. Summarized again and again, the misread moment became a habit of mine in its profile, with a count, and nothing in the profile led back to the frame it came from.',
          'Treat what it sees as a guess, until it sees it again or I confirm it. Let every line of the profile lead back to the frames behind it, so a wrong one can be found and undone. No one reviews 157 hours of frames: correction has to come by talking. When it speaks first, it has to remember what it already said. And off should be obvious; I took it off for video calls, since the people around me never agreed to be seen.',
          'Seeing was the easy part. The hard part is deciding which moments matter to you.',
        ],
        figure: 'witness-profile',
        mediaAfter: 3, // the profile right after the misread, before the lessons
      },
    ],
    info: [['Role', 'Research, system design and engineering, solo'], ['Thesis', 'Master of Advanced Architectural Design, Carnegie Mellon University'], ['Advisors', 'Jeremy Ficca, Paul Pangaro'], ['Year', 'Spring 2026'], ['Method', 'Research through design: a week of calibration, then two weeks of autoethnography'], ['Built with', 'Swift (iOS capture app), Python (server and monitors), OpenClaw, vision models via OpenRouter'], ['Video', 'https://www.youtube.com/watch?v=NEK2SAGsXAc']],
    process: [
      { narrow: true, media: [{ src: '/media/works/space-self-log/device-front.webp', alt: 'The iPhone on the neck mount from the front, the capture app open', caption: 'The capture app, running on the iPhone.', tiny: true }] },
      { media: [{ src: '/media/works/space-self-log/capture-monitor.webp', alt: 'The capture monitor: the phone camera streamed live with motion and sound levels and the capture decisions', caption: 'The capture monitor, built to watch and tune what the phone takes.' }] },
      { media: [{ src: '/media/works/space-self-log/server-monitor.webp', alt: 'The server monitor: incoming frames, the notes written from them, and the memory as it grows', caption: 'The server monitor: frames come in, notes go out, the memory grows.' }] },
    ],
  },

  'bread-reader': {
    title: 'Bread Reader',
    thumb: '/media/works/space-self-log/cover.jpg', // the map's picture: the rooms plan, still, with a pie of what was done in each room and the counts beside it, so it reads as data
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
  // From the outline in map-facts.ts ('playground-os'). The kitchen is the Figma prototype's own frames, played with its Smart Animate (PlaygroundRun).
  'playground-os': {
    title: 'Playground OS',
    reel: ['/media/works/playground-os/frames/program-02.webp@1.25', '/media/works/playground-os/sketch-white.webp@.55'], // the program over the counter, the whole frame with its header (the moment 1-9 shows); the playground sketch it all came from (1-5 is see-through: on white here, so A's dark map can show it)
    years: 'Fall 2024',
    intro: 'A concept for an operating system made for creating, not consuming. Its parts come from a playground: space, materials, tools and equipment. Shown in a kitchen, in XR: it sees you are making dinner, shows what other cooks made, and with an AI assistant helps you build a small program from blocks others made. A course project, fall 2024.',
    hero: { src: '/media/works/playground-os/frames/program-02.webp', alt: 'In the kitchen, a program of blocks over the counter: a camera, an Ingredient Inspector, Chinese recipes and a Smart Filter, wired together; you ask about spicy dishes and the assistant answers' }, // the whole frame, header and all, of the moment 1-9 shows (1-9 stays the cover, first in the reel)
    sections: [
      {
        title: 'The idea',
        text: [
          'The assignment was to take a piece of prior art, grow a new idea from it and prototype it, in a week or two. I took Alan Kay’s 1972 paper, “A Personal Computer for Children of All Ages”, and its drawing of two children on the grass, learning physics as they played a game.',
          'Kay saw the Dynabook less as a box than as something that helps you grow, and that you grow with. Fifty years later we had the tablet, and mostly we watched, scrolled and bought on it. I asked what a computer would be like if it worked like a playground, where children make things without being taught.',
        ],
        mediaRows: [2],
        media: [
          { src: '/media/works/playground-os/dynabook-children.webp', alt: 'Kay’s drawing: two children sit on the grass, each with a Dynabook, playing a game together', caption: 'A Personal Computer for Children of All Ages, Alan C. Kay, 1972.' }, // 1-6 with its printed caption cut off
          { src: '/Assets/Works/Playground OS/1-1.webp', alt: 'A diagram of Kay’s idea: personal computing is computation and responsiveness, displaying and sensing; something that helps you grow and that you grow with; so an environment, with effective undo to encourage you to explore, and effective help', caption: 'What I took from Kay: an environment, with undo and help.' },
        ],
      },
      {
        title: 'A playground, not a desktop',
        text: [
          'Each part of a playground became a part of the OS. The space became the community: a safe place to explore and build together. Materials like sand and sticks became data, shaped and undone. Tools like a shovel became functions, to get materials and use them. Equipment like a slide became programs, built before or left unfinished, ready to use or change. And nature, the trees, grass and insects you watch and copy, is the real world itself, seen through the OS.',
          'Kay asked for good undo, so you dare to try, and good help. A playground already gives both: sand can always be smoothed again, and what others built is there to learn from. The dock carries the four: Space, Materials, Tools, Equipments.',
        ],
        mediaRows: [1, 1],
        media: [
          { src: '/Assets/Works/Playground OS/1-5.webp', small: true, alt: 'A pencil sketch of a playground among trees, its parts labelled: space, nature, materials, tools and equipments' },
          { src: '/Assets/Works/Playground OS/1-8.webp', alt: 'A table: each part of a playground, its examples, what it gives (help, undo, an environment), and the part of Playground OS it becomes, with its dock button', caption: 'From the playground to the OS, and the dock button for each.' },
        ],
      },
      {
        title: 'An AI assistant* that starts from where you are',
        text: [
          'The OS speaks through an AI assistant, and it reads the room first. In the kitchen it says it looks like you are making dinner, remembers you like trying new things, and asks what you will cook tonight.',
          '* What is now called an agent. In fall 2024 there were AI assistants; Anthropic’s “Building effective agents” came out that December, Operator and Claude Code in early 2025.',
        ],
        figure: 'playground-context',
      },
      {
        title: 'What the spark asks of you',
        text: ['Each line from the assistant starts with a spark, and its colour says, before you read a word, what the line asks of you. Yours start with your face.'],
        figure: 'playground-spark',
      },
      {
        title: 'What others made here',
        text: ['Over the counter float what the cooking community made. You join #Chinese Dishes and ask whether anyone has made a program to pick a recipe from what you have.'],
        figure: 'playground-community',
      },
      {
        title: 'Build it with the assistant',
        text: [
          'The assistant finds the blocks: Ingredient Inspector under Equipments, a Camera and a Smart Filter under Tools, the Chinese recipes under Materials, each made by someone else and used for a few credits. Wired together, the camera feeds the inspector, and its ingredients meet the recipes in the filter. Worried about spice, you ask; it suggests your health data and preferences, and they join through a second filter.',
        ],
        figure: 'playground-build',
      },
      {
        title: 'Run it, then give it back',
        text: ['It runs on the counter: the inspector marks each ingredient, the filters pass, and it suggests stir-fried vegetables with chicken, about thirty minutes, right for a quick dinner. Then you save and publish it as Personalized Recipe Advisor, for the next person, and a cooking tutorial opens over the counter.'],
        figure: 'playground-run',
      },
      {
        title: 'One OS, shown in XR',
        text: [
          'The OS is meant for any device: a phone, a tablet, a laptop, glasses or a headset, a watch or a ring. The kitchen is shown in XR because there the interface sits over the real place: the room itself becomes the playground, and the camera can see what is on the counter.',
          'Kay drew the Dynabook in more than one form too, in the early seventies. Apple Vision Pro had just come out the year I made this, and smart glasses since have only made it easier to imagine.',
        ],
        mediaRows: [2],
        media: [
          { src: '/media/works/playground-os/dynabook-forms.webp', alt: 'Kay’s viewgraph from the early 1970s: the Dynabook as a tablet, as glasses wired to a pocket unit, and on the wrist, with gesture, speech and telephone noted', caption: 'The Dynabook in three forms, Alan C. Kay, early 1970s.' }, // 1-7 with its printed caption cut off, the caption given below instead
          { src: '/Assets/Works/Playground OS/1-3.webp', alt: 'My pencil sketch of devices: a watch and a phone, a tablet, a laptop, glasses and a headset, and a ring', caption: 'Mine, fifty years on: one OS on any of them.' },
        ],
      },
    ],
    tryIt: {
      text: ['The Figma prototype is still public. Click through dinner in the kitchen, from the first question to the cooking tutorial.'],
      links: [{ label: 'Open the prototype', url: 'https://www.figma.com/proto/V0ihfXRV5fQM5eiTXcEOBc/Playground-OS-scenario?node-id=7-306&scaling=scale-down&content-scaling=fixed&page-id=7%3A271&starting-point-node-id=7%3A306' }],
    },
    info: [['Role', 'Concept, interaction and UX design, solo'], ['Course', 'The History and Future of Interaction Design, Carnegie Mellon University, with Paul Pangaro'], ['Year', 'Fall 2024'], ['Tool', 'Figma'], ['Status', 'Design concept, not built']],
  },
};
