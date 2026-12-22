// The new long work pages, one scroll each, after humansize's: an intro and a hero, the idea, a few sections (one design
// decision each), how to try it, and the info. Drafted from the outline in map-facts.ts; every sentence must stand on
// that work's fact card. Shown only in the lab for now, at /lab/a/works/<id> and /lab/b/works/<id>.
export type Media = { src: string; poster?: string; alt: string; caption?: string; captionUrl?: string; phone?: boolean; bare?: boolean; small?: boolean; tiny?: boolean }; // phone: an iPhone screen, shown in the iPhone's own frame; bare: no card behind, square corners (a picture with see-through gaps); small: this one picture at the text's width; tiny: this one picture smaller still, about half the text's width
export type PageSection = { title: string; evolution?: boolean; anchors?: Record<number, string>; placeholdersAfter?: Record<number, string>; entry?: string; bullets?: string[]; groupTitle?: string; heading?: 'chapter' | 'topic' | 'detail'; text: string[]; media?: Media[]; mediaAfter?: number; mediaRows?: number[]; mediaLast?: number; mediaLastAfter?: number; mediaNarrow?: boolean; figure?: 'risee-idea' | 'risee-actions' | 'risee-rings' | 'risee-match' | 'risee-eyes' | 'risee-versions' | 'nightshift-idea' | 'nightshift-touch' | 'nightshift-minute' | 'nightshift-tap' | 'nightshift-notch' | 'bread-decode' | 'bread-slices' | 'bread-scanner' | 'bread-poem' | 'justjazz-band' | 'justjazz-keys' | 'justjazz-answers' | 'justjazz-form' | 'justjazz-iterate' | 'justjazz-details' | 'justjazz-model' | 'bold-shapes' | 'bold-fix' | 'bold-beta' | 'bold-look' | 'bold-ai' | 'banana-fit' | 'banana-steps' | 'banana-shapes' | 'banana-case' | 'banana-ring' | 'piko-arms' | 'piko-taps' | 'piko-system' | 'witness-rooms' | 'witness-memory' | 'witness-capture' | 'witness-tiers' | 'witness-profile' | 'rabbit-pizza' | 'rabbit-loop' | 'rabbit-sizes' | 'rabbit-process' | 'rabbit-memory' | 'rabbit-wheel' | 'rabbit-alley' | 'playground-spark' | 'playground-context' | 'playground-community' | 'playground-build' | 'playground-run' }; // figure: drawn in code, shown in place of media
// entry: this section begins an article; a row of small tabs above the first one switches between articles, and only the
// part between the sections before it and Try it changes.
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
  opening?: ('witness-log' | 'bold-devices' | 'bold-wall' | 'risee-orbit' | 'risee-screen' | 'nightshift-screen' | 'justjazz-stage' | 'rabbit-opener')[];
  sections: PageSection[];
  // a link to the work's own website (on gochris.work, or lino.one's front page) is drawn as the main button; every other link is secondary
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

const L = '/media/works/lino-app';

export const pages: Record<string, WorkPage> = {
  'lino-app': {
    title: 'Lino',
    icon: `${L}/app-icon.webp`,
    thumb: `${L}/window-{style}.webp`,
    reel: [`${L}/window-{style}.webp@1`, 'fig:lino-spark@1.02', 'icon@.34'], // Lino itself, not what is made in it: its window, light or dark (the monkey without the winter hat of the page's film); its AI's panel with the monkey on it, at work, live; the icon
    years: '2024 – now',
    intro: 'Lino is an infinite canvas for thinking things through with AI. You can spread out everything you’ve collected, draw connections and work with an agent on the same notes and sketches. The work you do to make sense of a subject also helps the agent understand you, even when you take a project elsewhere. I started Lino in a class at Carnegie Mellon. Today I design and build it on my own and run the company behind it.',
    hero: { src: `${L}/hero.mp4`, poster: `${L}/hero-poster.jpg`, alt: 'A musician gathers references for a live show and asks Lino AI to build a visual from them.' },
    sections: [
      {
        title: 'The idea',
        text: [
          'I’d wanted to make my own note-taking app for a long time, probably four or five years. I’ve always loved Steve Jobs’s definition of creativity. “Creativity is just connecting things.”',
          'I’m almost obsessive about keeping the things I collect in a form I can use again. If a passage makes me stop reading, I want to keep the passage itself, where it came from and the thought it sparked. I want all three within reach when I’m working on something entirely different years later.',
          'The part that kept bothering me was that I had to remember what I’d saved in order to look it up. **How many connections was I missing simply because it never occurred to me to look?**',
          'In 1945, Vannevar Bush imagined the Memex, a desk that could hold everything you’d ever read and let you follow trails from one idea to another. In many ways it was an intellectual ancestor of personal knowledge bases, knowledge graphs and even the Web.',
          'Nearly 80 years later, I got to reimagine that desk for a class. With an LLM reading along, perhaps the desk itself could pick up a trail I’d forgotten.',
          'In my 2024 Figma prototype, I could bring up Lino from the menu bar while reading Bush’s essay. Selecting his name gave me a card about him. Selecting “Memex” in that card gave me [a second card on the canvas](#lino-canvas), linked to the first. I wanted to be able to take [either card into another project](#lino-objects) and have [the connection come with it](#lino-connections).',
          'By the end of 2025, after three semesters of programming and HCI, I couldn’t wait any longer. I started building Lino.',
        ],
        mediaAfter: 4,
        mediaRows: [1, 1],
        mediaLast: 1,
        mediaLastAfter: 6,
        media: [
          { src: '/media/works/lino/memex.webp', small: true, alt: 'A cutaway drawing of the Memex desk.', caption: 'The Memex, as imagined by Vannevar Bush in “As We May Think” (1945).' },
          { src: `${L}/prototype-card.webp`, small: true, alt: 'Cards for Vannevar Bush and the Memex in my Figma prototype.', caption: 'My 2024 Lino prototype' },
        ],
      },
      {
        entry: 'One year in',
        groupTitle: 'How Lino found its purpose',
        title: 'A canvas for thinking',
        evolution: true,
        anchors: { 0: 'lino-canvas' },
        placeholdersAfter: {
          1: 'Early Lino · Markdown cards, images and links',
          2: 'Following a link · Switching pages vs. reading side by side',
          8: 'Lino · A canvas with cards, images, links, sketches and tables',
        },
        heading: 'topic',
        text: [
          'The first working version of Lino brought most of what I’d sketched a year earlier to life. The canvas itself was surprisingly simple, with just Markdown cards, images and links.',
          'In other note-taking apps, following a link usually meant losing sight of the passage that had sent me there. In Lino I could put the two passages side by side and keep both in view as I followed the next link.',
          'The following semester, I started taking my lecture notes in Lino. I could zoom in on the concept we were discussing, then pull back far enough to see how it fit with something we’d covered weeks earlier. **For the first time, I felt like I had the whole course at my fingertips.**',
          'Before long, I was finding more and more things I couldn’t quite express with cards, images and links alone. I needed new tools to get my thoughts down.',
          'At my desk, I’d reach for a sheet of paper to jot down a passing thought or open my sketchbook to work out how something might look. For the first time, I found myself reaching for different tools in Lino, too.',
          'I called the things I could make or collect in Lino **artifacts**. What interested me was how each one helped me think through a different aspect of the same problem. A sketch could show me how a design might work, a table how it compared with the alternatives.',
          'That’s how I came to think of them as **mind tools**. Lino was becoming an open space to think in, with a collection of mind tools within reach.',
          'And each time I started a new project, I could draw on everything I’d made and collected, with the connections between ideas still intact. All along, I’d been building a **visual personal knowledge base**.',
        ],
      },
      {
        title: 'A shared workspace for humans and AI',
        evolution: true,
        heading: 'topic',
        text: [
          'In the Figma prototype I’d imagined AI suggesting things worth connecting, choosing the kind of relationship between them and even writing the label on the line. When I started building the agent in the spring of 2026, I wanted to see how far we could get working side by side on an idea that was still taking shape.',
          'I have a whole Space in Lino for learning whatever happens to catch my interest, right down to the history of Godzilla. I also use it to research episodes of a music podcast. I can ask the agent to look things up and make cards for me. Once the cards are on the table, I can put two of them together, add a thought of my own and ask the agent to follow up on the connection.',
          'I find it surprisingly hard to explain in a chat what I’m getting at. Sometimes it’s much easier to point to two cards on the canvas. The agent can see them both, too.',
          'Often, the reason I couldn’t explain an idea to the agent was that I hadn’t quite worked it out myself. I was starting to appreciate just how much I needed that space to think.',
          'With a single sentence I could ask an agent to draft an entire essay. Figuring out what I actually wanted to say might still take me a week. **I was the bottleneck.**',
          'I began to think that if AI could eventually handle all the execution, software designed for humans would have one job left. **Help us think.**',
          'Sometimes I’m happy to get a finished draft in one go. But when I care about what I’m writing, I want a hand in every turn it takes. Halfway down the page I might write a sentence that finally captures what’s been bothering me. Suddenly I know what the whole essay should be about.',
          'In [an essay I wrote in June 2026](https://medium.com/@gochris/intent-engineering-42af3438bdc5), I called this process **Intent Engineering**. It’s the work of turning an intuition into a direction you can act on, then revising that direction as you see what you’ve made.',
          'Lino and its mind tools seemed almost tailor-made for it. I could give an idea **breadth** by laying it beside something from another field, or explore it in **depth** by tracing a connection back to its source. And that sentence halfway down the page could move to the center of my canvas, with everything else rearranged around it. That’s what I meant by letting intent **flow**.',
        ],
      },
      {
        title: 'A source of personal context for AI agents',
        evolution: true,
        heading: 'topic',
        anchors: { 7: 'lino-name', 8: 'boulesis-note' },
        text: [
          'Suppose I take that one sentence into another app and ask an agent there to help me finish the essay. I know why it matters. The agent sees a sentence.',
          'Back on my canvas there’s the passage that got me thinking, the argument I tried first and the note where I worked out why it fell short. I’d put them there for my own benefit.',
          '**The work I’d done to understand a subject could also help an agent understand me.**',
          'I’d assumed I had to build a place where I could finish everything I started in Lino. Now I wanted to take that understanding with me, whether I was writing somewhere else or starting a design project in Claude Code.',
          'In December I released [Connectors](https://www.lino.one/docs/lino-ai/connectors) in beta on desktop. They let me give other AI apps access to my notes and decide separately for each one whether it can write back.',
          'With every new agent I let into Lino, I come back to the same question. After working with it, do I have a clearer sense of what I want to make and why?',
          '**Lino is built for humans.** That belief is why I named my company [Boulesis](https://boulesis.one).[¹](#boulesis-note) For me, the name is a reminder that the intent behind what we create is ours.',
          'When I started, Lino was short for **LI**nk + **NO**te. Now it stands for **L**et **IN**tent **O**ut.',
          '¹ In Aristotle’s ethics, the Greek word *boulēsis* (βούλησις) means [“wish”](https://academic.oup.com/book/4884/chapter-abstract/147263167) — a desire for an end we see as good.',
        ],
      },
      {
        groupTitle: 'Designing for the way we think',
        title: 'Designing for less distraction',
        heading: 'topic',
        text: [
          'One principle guided me from the start. **Keep the cognitive load of using Lino as low as possible.**',
          'In a lecture, the professor might say something that reminds me of a concept from weeks earlier. By the time I’ve found the old note and drawn an arrow, I’ve missed the next sentence.',
          'If I’ve already referenced the old card in today’s notes, why should I have to draw a line to it as well?',
          'I borrowed an idea from [[backlinks]]. A little number in the top right corner of each card tells me how many things it’s connected to. I call it the **Related Badge**. As soon as I reference the old card, I can open its badge and find today’s notes there. An image I include in my notes gets the same link back to them.',
          'Sometimes drawing a line is how I work out that two ideas belong together. Even then, all I want to decide is what connects to what. Lino figures out which side of each card the line meets and where it bends.',
        ],
        placeholdersAfter: { 5: 'Cards and their connections on a Lino canvas' },
      },
      {
        title: 'One object, multiple contexts',
        heading: 'topic',
        anchors: { 0: 'lino-objects' },
        text: [
          'I’ve always had trouble deciding where an idea belongs. Take the Memex. It belongs in my notes on the history of computing just as much as it belongs in my research for Lino.',
          'So I separated **what something is from where it appears**. Every **artifact** exists independently of the canvases it appears on. Each time I put it on a canvas, I get an **instance** of it.',
          'The Memex can be a small entry on a timeline in one place and take up half the canvas in another. If I correct the date on either card, I’ve corrected it everywhere.',
          'I can also take it off my timeline and keep it in my research. That’s why **Remove** takes the card off this canvas, while **Delete** erases it everywhere.',
        ],
        placeholdersAfter: { 4: 'The contents are shared. Size and position belong to each canvas.' },
      },
      {
        title: 'Connections that travel with an idea',
        anchors: { 0: 'lino-connections' },
        heading: 'topic',
        text: [
          'A line on a whiteboard belongs to the drawing. But the moment I write “proposed” on the line from Vannevar Bush to the Memex, I’m saying something about the two things at either end.',
          'So I attached the relationship to the artifacts. Bring those two cards together on another canvas and **the line draws itself.** Even if I bring just Bush’s card, its Related Badge gives me a way back to the Memex.',
        ],
        placeholdersAfter: { 2: 'The layout changes. The relationship stays with the two cards.' },
      },
      {
        title: 'Why the canvas needed a Side Panel',
        heading: 'topic',
        text: [
          'For all the room I had on an infinite canvas, I kept wanting a little space beside it. Whenever I zoomed in far enough to read a long card, I lost sight of the connections around it.',
          'The **Side Panel** lets me open the card at full size and keep the canvas in view. I can also browse the **Artifacts** gallery for a sketch I remember making, even if I’ve forgotten where I put it.',
          'On desktop I can read an article in the **Browser** or preview a PDF from **Files** beside my notes. When I find a passage I want to keep, I can drag it straight onto the canvas.',
          'The panel works in the other direction, too. I can write “Send the sketch on Friday” beside the sketch. Come Friday, **Schedule** gathers it up with tasks from all my other cards. Checking it off there checks it off in the original note.',
        ],
        placeholdersAfter: { 4: 'A long card open in the Side Panel, with the canvas still in view' },
      },
      {
        title: 'Making your own mind tools',
        heading: 'topic',
        text: [
          'A sketch needs a pen. A table needs rows and columns. But once I step back onto the canvas, I can connect the sketch to the table exactly as I’d connect two cards. That gave me a common language for adding new mind tools.',
          'For a while I was choosing what to build by asking what lots of people would find useful. Then I started wondering about the opposite extreme. What if one person needed a tool for thirty seconds?',
          'Take an equation in a set of lecture notes. It might take just one drag of a slider to understand what changing a coefficient does to the curve. Who’s going to build an app for that?',
          'I made **Sparks** so the agent could build that little interactive tool on the spot. A Spark is an artifact, too. It can sit beside the equation and stay connected to it long after those thirty seconds are up.',
          '**I could leave the choice of what counts as a mind tool to the person doing the thinking.**',
        ],
        placeholdersAfter: { 5: 'A Spark beside an equation, with a slider that changes the curve' },
      },
      {
        groupTitle: 'Designing for humans and agents',
        title: 'How an agent sees a canvas',
        heading: 'topic',
        text: [
          'I’d put a great deal of effort into making a canvas easy to take in at a glance. Then I had to design it for a collaborator who couldn’t glance at it.',
          'Think of the research for a podcast episode. To find a particular interview, I might recognize the title of a card, or remember that I put it next to a record cover. To check what the musician actually said, I need to open the interview.',
          'The agent needs both views, too. Reading every word of every interview just to find one of them would be slow and expensive. And in my early experiments with smaller models, giving them too little to go on led to mistakes.',
          'So I gave the agent a way to look around before it starts reading. The agent can get an overview of what’s on the canvas, where each thing sits and how it connects to the rest. It can then open individual artifacts in full. A canvas can also carry a short note for the agent about what we’re working on and where we left off.',
          'For a person, I’d put a little number on a card. For a model, I was deciding how much information a tool should return. I enjoyed how familiar that decision felt.',
        ],
      },
      {
        title: 'Letting the agent choose its next step',
        heading: 'topic',
        text: [
          'My first agent got more complicated every time I tried to make it better. I was anticipating all the different routes it might take through a task and trying to decide the next step for it.',
          'Even a request as simple as checking a quote can go a few different ways. The interview might be right there on the canvas. A card might contain only a link to it. Or I might already have saved the transcript somewhere else in Lino.',
          'In the summer of 2026, I rebuilt the agent around a much simpler loop. Give the model a place to start and tools to explore it. Let it choose one, see what comes back and decide what to do next.',
          'The work shifted to designing those tools. Searching across my collection has to find an interview even if I’ve taken it off every canvas. Opening a link has to let the agent read past the preview. And if it starts chasing the wrong lead, I need to be able to steer it mid-reply.',
          'I shipped the rebuilt agent in September with Lino 1.0. By then I was quite comfortable letting it find its own way through my notes. I felt differently about letting it rewrite them.',
        ],
      },
      {
        title: 'Who gets to change my notes?',
        heading: 'topic',
        text: [
          'I’d happily let the agent collect a dozen references while I’m writing. I’d be much less happy if I came back to find it had tidied up the paragraph I was struggling with. Sometimes the awkward bit is exactly where I’m still working out what I think.',
          'I drew a distinction between adding something new and changing my work. New cards can go straight into my Inbox. In Manual mode, proposed edits to my own writing come back together at the end of the reply. I can keep a correction to a date and leave a rewrite of my opening paragraph unchecked.',
          'I also kept the two kinds of undo separate. I can undo the agent’s changes from its reply without undoing the work I did while it was busy.',
          'Some early users got me thinking about what happens long after I’ve accepted an edit. Months later, when I’ve forgotten the conversation, will I remember which words were mine?',
          'When I recognize a paragraph in my own notes, I tend to assume I’ve thought it through. These days I might have written the first half and barely skimmed the second.',
          'In code, Git can tell me who changed a line. I wanted a similar cue while reading, so Lino can show me which words came from AI, even within a paragraph we wrote together.',
          '**I wanted to know which ideas I still owed a little thought.**',
        ],
        placeholdersAfter: { 3: 'New cards go to the Inbox. In Manual mode I can accept a date correction and skip a rewrite.' },
      },
      {
        groupTitle: 'Learning from users',
        title: 'The cost of a new way of working',
        heading: 'topic',
        text: [
          '“Why didn’t you tell me that earlier?”',
          'I heard some version of this more often than I care to admit. Someone would get stuck, I’d demonstrate an interaction I was particularly pleased with, and in a few seconds it would all make sense. I found that incredibly frustrating. I couldn’t be there to give everyone the demo.',
          'Take navigation. I thought I’d done my friends a favor by sparing them the trouble of deciding where a file belonged. They wanted to know where their file was.',
          'I’d been thinking about the freedom to put something in several places. They were looking for the reassurance of being able to find it in one.',
          'I’d put Spaces, my name for groups of canvases, in a strip down the side of the window. After watching friends try to get around, I went back to a familiar sidebar that shows the canvases in each Space.',
          'I finally understood what *Don’t Make Me Think* meant for Lino. I’d been asking people to understand my whole idea about objects and contexts just to get back to yesterday’s work.',
        ],
      },
      {
        title: 'When a little more is clearer',
        heading: 'topic',
        text: [
          'I had one fairly obvious advantage over everyone trying Lino for the first time. I knew where I’d put everything.',
          'To me, a control that stayed hidden until I needed it was one less distraction. To someone who’d never seen it, there was no reason to go looking. **With less on the screen, they had more to figure out.**',
          'I still wanted the lowest possible cognitive load. Now I had to think about the first five minutes as carefully as I’d thought about the next five years.',
          'I’ve redesigned Lino’s onboarding five or six times. One gave people a checklist of things to try. Deciding what to put at the top turned out to be quite humbling.',
          'One of the things people loved most was dragging a passage straight out of an article and onto the canvas. It had seemed like such a small detail to me. People could also build an entire mini app with Sparks, yet many had a hard time thinking of one they needed.',
          'It makes sense to me now. To try Sparks you have to dream up a use for a tool you’ve just met. The person reading an article already knows which sentence they want to keep.',
          'I now try to get people to that first useful moment with as little teaching as possible. In version 1.2, I built the welcome canvas around just five terms. The rest can wait. A hint points out the Inbox when you first encounter it and retires once you’ve used it. You can carry on working the whole time.',
        ],
      },
      {
        groupTitle: 'From a product to a company',
        title: 'Finding the first users',
        heading: 'topic',
        text: [
          'I founded Boulesis in July 2026 and released Lino 1.0 that September. I was the designer, the developer and the person putting up flyers at a university.',
          'Getting Lino into people’s hands has been harder than anything I’ve built.',
          'When someone gets stuck using a design I’m proud of, at least I know what to do with the disappointment. I go back to my computer, take the thing apart and build it again. I’ve done that more times than I can count.',
          'It took me longer to recognize when a redesign wouldn’t help. I’d taken it for granted that lots of people would feel the relief I felt when I could finally see a whole course spread out in front of me. Quite a few would much rather read a document from top to bottom.',
          'That was hard to hear. I’d been looking for students and designers. Two people in the same class can have entirely different ideas of what a good set of notes looks like.',
        ],
      },
      {
        title: 'Learning to introduce Lino',
        heading: 'topic',
        text: [
          'On a flyer I had about as long as it took someone to walk past. The words I’d found useful while building Lino were almost useless here. “Artifact” and “instance” would have cost me a paragraph each.',
          'Eventually I got it down to six words.',
          '**Your notes, your ideas, your AI.**',
          'The word doing the most work is the one that appears three times. By the time I get to “your AI,” I’ve already said what makes it yours.',
          'I can put those six words on a flyer. I still have to find the people who’ll stop to read it. That’s the part of running a company I’m struggling with most.',
        ],
      },
      {
        groupTitle: 'Where Lino is heading',
        title: 'What belongs in Lino',
        heading: 'topic',
        text: [
          'One of the best reactions I ever got in a demo was to a feature I’ve since taken out. People loved watching AI turn what they’d been working on into an image.',
          'I’d let Lino grow in too many directions. To decide what to keep, I went back to the question I’d asked about sketches and tables. What kind of thinking does this make easier? For now, I’ve set image generation aside.',
          'I still want to make Lino my favorite place to work. I can read an article almost anywhere, yet I keep choosing to read in Lino. I can pull out a passage, leave a thought beside it while it’s fresh and go on reading. A year from now, I’ll have some idea why I stopped there.',
          'The better agents get, the more I want to give them access to that collection. A passage I saved for a podcast might have something to do with a design I’m working on a year later. I’d love an agent to notice the connection while I’m still trying to put my finger on it.',
          'I want Lino to be the place people think of when they hear **Intent Engineering**. For me, it often starts with a sentence. I know why I stopped to save it. What I can’t predict is what I’ll make with it.',
        ],
      },
    ],
    tryIt: {
      text: ['Lino is free to start. Download it for your Mac, try the beta for Windows, or open it in your browser.'],
      links: [{ label: 'Get Lino', url: 'https://www.lino.one' }, { label: 'Read the essays', url: 'https://www.lino.one/blog' }],
    },
    info: [
      ['Role', 'Founder. Product, design and engineering, solo'],
      ['Years', '2024 sketch, 2025 – now'],
      ['Platform', 'macOS, web, Windows (beta)'],
      ['Status', 'Released September 2026'],
      ['Company', 'Boulesis, founded July 2026'],
      ['Essay', 'Intent Engineering', 'https://www.lino.one/blog/intent-engineering'],
      ['Site', 'lino.one', 'https://www.lino.one'],
    ],
  },
  // From the old page's wording and the old site's pictures; nothing new drawn.
  'hill-making': {
    title: 'Hill Making',
    reel: [`${HM}/painting.webp@1.1`, `${HM}/trees.webp@.72`, `${HM}/clouds.webp@.72`, `${HM}/cave-tall.webp@.72`, `${HM}/stone-white.webp@.6`], // the painting with its glowing rock; three generated projections of one size (a tree, clouds, the cave wall cropped to match); the sensing stone taken apart
    years: 'Fall 2023',
    intro: 'As a child, I loved getting lost inside a miniature mountain in a park near home. Years later, I built an installation inside one. Rest your hand on a stone and a Chinese landscape painting unfolds around you in light and sound.',
    hero: { src: `${HM}/painting.webp`, alt: 'A Chinese landscape painting in grey, with a glowing green rock at its centre' },
    sections: [
      {
        title: 'A mountain in a garden',
        text: [
          'In China we call these mountains jiashan (假山). Garden builders pile rocks into peaks and ridges, leaving just enough room between them for paths, tunnels and sometimes whole caves.',
          'They share a long history with shanshui (山水), the Chinese tradition of landscape painting. The word means “mountains and water.” In a painting, your eye might follow a path into the mountains until it disappears behind a rock. **In a garden, you can follow it with your feet.**',
          'For centuries, scholars retreated to gardens like these to clear their minds. Looking back, I think of the jiashan as an ancient kind of healing space. I’d felt it as a child without knowing what to call it.',
        ],
      },
      {
        title: 'What changed in those few steps?',
        text: [
          'One moment I’d be tucked away in a cave. A few steps later I’d find myself on a high platform, looking out over the park. I wanted to understand how such a short walk could change the way I felt.',
          'I studied rock gardens in Suzhou and Yangzhou, tracing the paths and breaking them down into five kinds of space. A cave gives you somewhere to pause. A gorge or a cliffside draws you along. A tunnel leads you through to the other side, and a platform gives you room to gather.',
          'I paired each space with a scene from a landscape painting and looked at what people did there. That led me back to the cave. What might happen in that moment when you stop walking?',
        ],
        media: [{ src: `${HM}/types.webp`, alt: 'A table of the five spaces: a photo of each in a Suzhou or Yangzhou garden, a diagram of what people do there, a landscape painting of it, and its motif', caption: 'Each space: a real one, what people do in it, a painting of it, and its motif.' }],
      },
      {
        title: 'A hand on the rock',
        text: [
          '**The hill had changed how I felt. Could the way I felt change the hill?**',
          'Chinese scholars and artists once shaped the hills they wandered through. *Hill Making* was my way of joining that tradition with light and sound.',
          'I wanted to start with a gesture that already belonged there. In a narrow passage, you reach out to steady yourself against the rock.',
          'So I built a stone that could sense the hand resting on it. An Arduino inside tracks your pulse and measures how easily your skin conducts electricity.',
          'I used those signals to make a rough guess at four states I called burnout, stress, calm and stimulation. A pulse can’t tell me how someone feels, but it could give the landscape a starting point.',
        ],
        mediaRows: [1, 1],
        media: [
          { src: `${HM}/stone-white.webp`, alt: 'The stone’s parts laid out, and an exploded diagram with a pulse sensor, LED ring, conductor plate and Arduino' },
          { src: `${HM}/test.webp`, alt: 'From raw signal to pre-processing to a small classifier with four feelings, above a photo of the stone wired to a laptop', caption: 'The stone, and testing it with a laptop.' },
        ],
      },
      {
        title: 'Clouds on the cave wall',
        text: [
          'I went back to the paintings for the hill’s reply. For stress, I chose clouds. I wanted to give a restless thought somewhere to drift. I used TouchDesigner to animate the clouds and projected them onto the uneven rock, with music to accompany them.',
          'For burnout, I chose mountains to open up the view. For calm, water. For stimulation, trees sending out new shoots.',
        ],
        mediaRows: [1, 2],
        media: [
          { src: `${HM}/cave.webp`, alt: 'Generated light thrown on the rock wall of a cave' },
          { src: `${HM}/trees.webp`, alt: 'A white tree grows in the dark' },
          { src: `${HM}/clouds.webp`, alt: 'A hand reaches into drifting clouds of light', caption: 'Generated light in the cave: trees, and clouds.' },
        ],
      },
      {
        title: 'Two people, one landscape',
        text: [
          'When a second person touches another stone, the two soundtracks and images overlap. **What you see on the wall now belongs to both of you.**',
          'I installed the piece in a real rock garden and filmed it there. In the storyboard below, I imagined what might happen next. Two strangers notice the change and start talking.',
        ],
        media: [{ src: `${HM}/visit.webp`, alt: 'A storyboard: visitors touch the stones, and two strangers end up talking' }],
      },
    ],
    info: [['Role', 'Research, design and prototyping, solo'], ['Type', 'Personal project'], ['Tools', 'Arduino, GSR and PPG sensors, TouchDesigner, ChatGPT API, Stable Audio'], ['Year', 'Fall 2023'], ['Video', 'Watch the demo', 'https://www.youtube.com/watch?v=L9DkcnfT-aA']],
  },
  // A light page, like Aurora House: the old page's wording and pictures, nothing new drawn.
  'vive-towers': {
    title: 'Vive Towers',
    reel: [`${VT}/tower.webp@1.2`, `${VT}/spaces.webp@.8`, `${VT}/story.webp@.7`], // tower, shared spaces, residents’ comic
    years: 'Fall 2022',
    intro: 'What happens when construction stops but people move in anyway? In 2022, I drew a possible future for an unfinished housing estate in China. In my version of 2030, the residents decide what gets built next.',
    hero: { src: `${VT}/tower.webp`, alt: 'A concrete tower wrapped in a soft, see-through lattice with gardens and platforms' },
    sections: [
      {
        title: 'Life between unfinished towers',
        text: [
          'Across China, some buyers moved into unfinished apartments without doors, running water or electricity. They collected rainwater, lit rooms with battery lamps and cooked together.',
          'Look at the vegetable plot in the photograph. The towers stood unfinished, yet the people living there had already begun to shape the space between them.',
        ],
        media: [
          { src: `${VT}/garden.webp`, alt: 'Residents digging a vegetable plot between the towers' },
          { src: `${VT}/window.webp`, alt: 'A resident by a window boarded with wooden planks', caption: 'City of Ecstasy (别样幸福城), one of the best known.' },
        ],
      },
      {
        title: 'Who gets to finish the estate?',
        text: [
          'I imagined an estate run by its residents. Sensors could suggest where a new space might be useful. Residents could also propose one themselves, and neighbours could spend tokens to support it. A proposal would need enough support before construction could begin.',
          'In the comic below, one resident spends a token on an emergency exit. Elsewhere, a crowd gathers for a party. What would a building look like if it could respond to both kinds of request?',
        ],
        media: [{ src: `${VT}/story.webp`, alt: 'A comic: a resident spends a token on an emergency exit, and a soft structure grows between the towers for a party' }],
      },
      {
        title: 'Drawing the routes',
        text: [
          'I used a slime mould simulation to explore how to connect the places people wanted to reach. I marked points on the towers and let the simulation trace paths between them. Those paths became the starting point for a structure suspended in the gaps.',
        ],
        media: [{ src: `${VT}/growth.webp`, alt: 'From the original elevation to hubs, sensors and seeds; a flow from residents’ data to proposals and a consensus vote; then the needs mingle, a slime mould simulation runs, and its trail becomes the dynamic spaces', caption: 'From a standard tower to the spaces grown on it.' }],
      },
      {
        title: 'A garden above the ground',
        text: [
          'In one drawing, the idea of a shared vegetable plot grows into a vertical farm. In other drawings, the same framework holds classrooms, a playground and a theatre. Each drawing shows a different way the same towers could grow.',
        ],
        media: [{ src: `${VT}/spaces.webp`, alt: 'Four elevations of the towers, wrapped in a lattice that holds a theater, farms, restaurants, classrooms and a playground' }],
      },
      {
        title: 'What could move',
        mediaNarrow: true,
        text: [
          'I drew translucent panels joined by connectors that could pivot. In the proposal, sensors would pick up changes in the weather and how people used the spaces, and the panels would shift in response.',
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
    reel: [`${T1}/open.webp@1.2`, `${T1}/iterations.webp@.9`],
    years: 'Summer 2024',
    intro: 'What would a voice assistant look like if it lived in your earbud case? I designed T1 during a summer internship to explore that idea. I gave the assistant half the screen for a face and left the other half for the album cover. Slide the screen up and the earbuds are right underneath.',
    hero: { src: `${T1}/open.mp4`, poster: `${T1}/open-poster.jpg`, alt: 'A grey earphone case with a screen showing a smiling face and a song; its lid slides open and the earbuds come out' },
    sections: [],
    info: [['Role', 'Design intern: concept, interaction and form'], ['Company', 'Veryloving, Inc.'], ['Year', 'Summer 2024'], ['Status', 'Concept']],
    process: [{ narrow: true, media: [{ src: `${T1}/iterations.webp`, alt: 'Four versions of the case, one after another: the screen and buttons move until the screen stands upright on one side', caption: 'Four studies of the case, exploring where the screen and buttons should go.' }] }],
  },
  // A short page: an architecture-school project (map-facts.ts, 'aurora-house'), told in the old page's words.
  'aurora-house': {
    title: 'Aurora House',
    reel: [`${AH}/house.webp@1.6`, `${AH}/ar.webp@.7`, `${AH}/team.webp@.62`], // the house; the facade through AR; the team on the bare foundation
    years: '2021 – 2022',
    intro: 'Four trucks brought two homes to a building site in Zhangjiakou, China. Our team had the structures up and the solar panels in place in under 20 days. I led the interior design group for Aurora House, our entry in Solar Decathlon China 2021.',
    hero: { src: `${AH}/house.webp`, alt: 'Aurora House: a timber-clad house under a slatted roof, a field of orange flowers in front' },
    sections: [
      {
        title: 'A change of plans',
        text: [
          'Our partners at the Technical University of Denmark drew the original plans. When the pandemic kept them from travelling to China, our team at Soochow University took on the job of adapting the design and building it on site.',
          'My work extended beyond the interiors. I helped revise the floor plan, develop the facade, source materials and put the house together.',
        ],
        media: [{ src: `${AH}/team.webp`, alt: 'Seen from above, the team waves from a bare concrete foundation', caption: 'Our team on the foundation, before the modules arrived.' }],
      },
      {
        title: 'How wide is a truck?',
        text: [
          'The width of a truck set a limit on what we could draw. Each steel module had to fit on the back of one, so we had 3.6 metres to work with.',
          'That summer, I spent many days working alongside the team in the factory to understand how the modules were made. The modules left the factory with insulation and pipes already inside. Together they formed two homes, one of 80 square metres and one of 60. Between them, a bamboo roof sheltered a shared courtyard.',
        ],
        media: [{ src: `${AH}/system.webp`, alt: 'Module design with two technical cores, and the structure: cast-in-situ foundation, steel modules, bamboo roof', caption: 'The modules, the two cores, and the structure.' }],
      },
      {
        title: 'Five angles, one wall',
        text: [
          'Our team designed the facade with bamboo tiles set at five angles, from 15° to 75°. The pattern was easy to see in the drawing. Standing at the wall, how would you know which way to tilt the next tile?',
          'Through a HoloLens 2 headset, we could see the drawing overlaid on the wall, with a different colour for each angle. On the roof, the same overlay revealed where the bamboo had drifted more than ten centimetres from the plan.',
        ],
        media: [{ src: `${AH}/ar.webp`, alt: 'A facade seen through AR, tiles overlaid in green, red and purple by angle, as two workers install them', caption: 'Assisted construction with AR, on a HoloLens 2.' }],
      },
      {
        title: 'From cranes to solar panels',
        text: [
          'On August 24 and 25, cranes lifted the modules onto the foundations. By September 8, the bamboo facade, roof trusses, solar panels, heating and ventilation were in place.',
          'We came back the following summer to finish the interiors and landscaping.',
        ],
        media: [{ src: `${AH}/steps.webp`, alt: 'The construction in nine steps, July 2021 to August 2022, each with a drawing and two site photos', caption: 'From the factory to the finished house, July 2021 to August 2022.' }],
      },
      {
        title: 'The 48-hour test',
        text: [
          'The pandemic pushed the competition back to August 2022. Aurora House passed the 48-hour zero-energy challenge and won an Excellence Award for its overall score. I received the Best Future Designer and Outstanding Participant Student awards.',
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
    intro: 'My bananas kept getting bruised in my backpack. The plastic cases I found were all molded to one particular curve. So I designed a 3D-printed case that bends to fit the banana I happen to have that morning.',
    hero: { src: `${B}/hero.webp`, alt: 'An orange 3D-printed case of ribs and spines wrapped around a ripe banana' },
    reel: [`${B}/hero.webp@1.2`, `${B}/dataset.webp@.8`, 'fig:banana-fit@.55', 'fig:banana-case@.6'], // in the order of the work: the case on a real banana; the dataset played fast (an animated webp, its blue ground cut away: the reel shows no video); the ring fitting short and straight bananas; from lines to ribs, three in one; the last two live
    process: [
      { media: [{ src: `${B}/to-3d-joined.webp`, alt: 'Three steps: the ring squeezed by hand, a chain of the same units bent to a banana outline, and the printed case held in a hand', caption: 'The ring, the ring bent to an outline, the case.' }] },
      { media: [{ src: `${B}/cases.webp`, alt: 'Three white printed cases, ribs on a curved spine, each bent to a different banana shape', caption: 'A case for each of the three groups I chose.' }] },
    ],
    sections: [
      {
        title: 'The idea',
        text: [
          'On Reddit, someone had posted a photo of a banana that actually fit their case. Apparently this was an occasion worth documenting.',
          'The gist of the top reply was “The case set unrealistic standards for bananas.” Were we body-shaming bananas now? (´•ω•`)',
          'We’d just learned about compliant mechanisms in a class at Carnegie Mellon. These are structures that move because the material itself bends. Half joking, I wondered, **could I make one case that fit every banana?**',
        ],
        mediaAfter: 1,
        media: [{ src: `${B}/reddit.webp`, alt: 'A banana lying in a yellow plastic banana case that happens to fit it', caption: 'The banana that fit. From the Reddit post.' }],
      },
      {
        title: 'A banana in two dimensions',
        text: [
          'I had to figure out where the case needed to bend. A banana starts out pointing down, then turns upward as it grows. Most of that curve lies in one plane.',
          'That meant I could start with a side view. If I could get a flat loop to follow the outline of a banana, I could work out how to wrap it around the fruit later.',
        ],
        mediaNarrow: true,
        media: [{ src: `${B}/bunch.webp`, alt: 'A bunch of green bananas still on the plant, each curving upward', caption: 'Photo by Forest and Kim Starr, CC BY 3.0.' }],
      },
      {
        title: 'How far could a ring bend?',
        text: [
          'I wanted to feel how easily these structures bent, so I printed seven designs I found online and tried them by hand. One was a ring I could squeeze into a long, narrow loop.',
          'What I liked about the ring was that the same little piece repeated all the way around it. I could draw it on the computer as a loop of straight lines and change the angle where each pair met.',
          'Each piece could only bend so far. How much would I need it to bend for a banana?',
        ],
        figure: 'banana-ring',
        mediaAfter: 1,
        media: [
          { src: `${B}/ring.mp4`, poster: `${B}/ring-poster.jpg`, alt: 'Two hands squeeze a printed ring into a new shape and let it spring back', caption: 'The Ring · Model uploaded by BØDEX on MakerWorld', captionUrl: 'https://makerworld.com/en/models/167337-the-ring-compliant-mechanism#profileId-183720' },
        ],
      },
      {
        title: '1,382 bananas',
        text: [
          'That depended on which banana I had in mind. I couldn’t find a collection of banana outlines to try the ring on, so I made one.',
          'I gathered photos from Alamy, iStock and Google Images, then used YOLO and edge detection to trace each banana. After removing duplicates, I had 1,382 outlines.',
          'Which curve should I measure, the banana’s back or its belly? I used both. I wrote a program to trace a line halfway between them and measure the thickness along it. Then I used the widest point as a common scale. With the bananas all facing the same way, I could lay one outline over another and see where their curves differed.',
        ],
        figure: 'banana-steps',
        mediaAfter: 2,
        mediaNarrow: true,
        media: [{ src: `${B}/dataset.webp`, alt: 'Cut-out bananas flicking past one after another, each a different shape', caption: 'A quick look through the collection.' }],
      },
      {
        title: 'Do bananas come in sizes?',
        text: [
          'I measured how much each banana curved, where it bent the most and how long it was relative to its width. I used K-means to group them by those three measurements.',
          'Five of the six groups were easy to name. There were short, straight bananas, long ones that bent in the middle, and so on. Then there was a group of just four bananas. I called them the odd ones.',
          'Xinyi Luo lined up the outlines within each group so we could see how closely they overlapped. I picked three groups with very different shapes to see what a case for each would look like.',
        ],
        figure: 'banana-shapes',
      },
      {
        title: 'Fitting ten bananas at once',
        text: [
          'I didn’t want to end up back on Reddit with a case that fit exactly one banana. So I laid the ring around ten overlapping outlines from the same group.',
          'I started with 24 points in a circle. I gave the ring a penalty for leaving gaps, a much heavier one for cutting into a banana, and another for bending more sharply than the printed pieces could manage.',
          'Then I used gradient descent. At each step, the program worked out which way to nudge each point to bring the total penalty down. After each nudge, it recalculated those directions for the new shape. The animation below replays all 100 steps.',
        ],
        figure: 'banana-fit',
      },
      {
        title: 'Back to three dimensions',
        text: [
          'The flat loop gave me two curves to work with. In Grasshopper, I turned the curve along the banana’s back into a flexible spine and grew two rows of ribs from it. The spine along the belly slides so the ribs can open and close around the fruit.',
          'With the ribs wrapped around it, the banana had its own exoskeleton.',
        ],
        figure: 'banana-case',
        media: [
          { src: `${B}/fit.mp4`, poster: `${B}/fit-poster.jpg`, alt: 'Two hands open a white printed case, put a printed banana in and close it', caption: 'Testing the fit with a 3D-printed banana.' },
        ],
      },
    ],
    info: [['Role', 'Idea, data, computer vision, clustering, shape optimization, parametric 3D design, 3D printing'], ['Team', 'Yixi (Chris) Wu, Xinyi Luo (outline alignment)'], ['Course', 'Computational Methods for Interactive Systems, Carnegie Mellon University, with Alexandra Ion'], ['Year', 'Spring 2025'], ['Tools', 'Python, OpenCV, YOLO, K-Means, Rhino, Grasshopper, PLA printing']],
  },
  // From the outline in map-facts.ts ('justjazz'); the figures are drawn in code, from JustJazz's own modules.
  'justjazz': {
    title: 'JustJazz',
    years: 'December 2026',
    intro: 'JustJazz is a jazz show you can join right on a web page. Pick up the trumpet and play a few notes on your computer keyboard. You might hear the piano play your melody back with a new ending. By the end of the tune, the whole band could be playing a melody you started. I wanted people who’ve never played an instrument to know what it feels like to improvise with a band.',
    hero: { src: '/media/works/justjazz/band.mp4', alt: '' }, // unused: the opening replaces it
    opening: ['justjazz-stage'],
    reel: ['fig:justjazz-stage@1', 'fig:justjazz-window@.62', 'fig:justjazz-angel@.42'], // the page as it is, live, with a visitor playing; the window on the street; the angel, who is the model
    sections: [
      {
        title: 'The idea',
        text: [
          'In May I went to New Orleans and spent four nights in a row in jazz bars. I came home loving jazz.',
          'I can barely play an instrument, and I can’t read music. Before that trip, the first thing that came to mind when I heard the word jazz was Louis Armstrong singing “What a Wonderful World.” What I saw in those bars felt like magic. Someone would play a few notes, another player would pick them up, and suddenly the whole band was going somewhere new. Nobody had said a word.',
          'I started learning the basics of jazz. As I learned how musicians improvise together, I kept coming back to those little exchanges. One day it struck me. What if I played a melody and my computer played something back? A jazz band seemed like the perfect place to try it.',
          'I built JustJazz in two days. I wanted someone like me to feel a little of that magic from inside the band.',
        ],
      },
      {
        title: 'Drawn like an old cartoon',
        text: [
          'One of the first things I decided was that the instruments should look like they’d stepped out of a 1930s cartoon. I wanted people to feel they could play before they knew anything about music. Those wildly exaggerated instruments came to mind right away.',
          'I drew all four in code, each in a single crayon line. I left out the musicians. The instruments do the swaying and stretching themselves.',
        ],
        figure: 'justjazz-band',
      },
      {
        groupTitle: 'Four tricks to help anyone play jazz',
        title: '1. Any key sounds good',
        heading: 'topic',
        text: [
          'The first secret is the chord. A chord is a group of notes played together. If the pianist plays a C major chord, for example, I can play C, E and G on the trumpet in any order and fit right in. An experienced player knows those notes by feel and can weave other notes in between.',
          'I wanted that freedom on my first try. So I gave each key a place in a seven-note scale that fits the current chord. The chords often change every bar or two, and the keys change with them. The same key might play F one moment and F sharp the next.',
          'I drew the keys like steps, from short to tall as the notes go up. They run from left to right on the computer keyboard too. The solid keys play notes in the chord. The fainter ones give you a way to wander between them.',
          'Of course, sometimes you want a little friction. Hold Shift to play a note that sounds slightly off. Hold it long enough and the piano changes chords to make it fit.',
        ],
        figure: 'justjazz-keys',
      },
      {
        title: '2. The band picks up your melody',
        heading: 'topic',
        text: [
          'This was the idea that started it all. In New Orleans, I’d heard one musician play a line and another pick it up. Now that I could find my way around the chords, how could I get a computer to play along with me?',
          'I thought of the patterns musicians pick up over years of rehearsing and playing together. They reminded me of the tricks writers use. Repeat a phrase with a twist. Turn a question into an answer. Bring back a line from much earlier.',
          'My first thought was to ask an LLM to write the next phrase, just as it might write the next sentence in a story. But could I count on it to finish before the next beat? **Music never waits.**',
          'Then I realized how much of a musical answer I could work out with simple math. Say I play three notes going up. Keep the timing, turn each upward step into a downward one, and suddenly my question has an answer.',
          'I came up with fourteen ways to respond. The band waits for a pause long enough to suggest you’ve finished a phrase. At first I had it pick a response at random and fit it to the chord and the beat. To my surprise, it sounded pretty good.',
        ],
        figure: 'justjazz-answers',
      },
      {
        title: 'A model that only chooses',
        heading: 'detail',
        text: [
          'That left a much smaller job for AI. Which of those fourteen responses would sound best right now?',
          'When you pause, JustJazz sends a small decision model a description of your phrase, where the band is in the tune and how you’ve reacted to earlier replies. The code rules out moves that won’t fit. The model scores the rest, and the band uses those scores to pick a move. The code still writes every note.',
          'A multiple-choice question like this is quick and cheap to answer. At the rates I tested, a thousand decisions cost about half a cent.',
          'The little angel looks up while the model thinks. Her halo marks the choice. If the model takes more than a second and a half, the band makes its own choice and plays on.',
        ],
        figure: 'justjazz-model',
      },
      {
        title: '3. You change the tune',
        heading: 'topic',
        text: [
          'I could play a line and get a reply. But it still felt like ping-pong. **I wanted it to feel like dancing.** A small move on my part should change where we both go next.',
          'In many jazz tunes, the band plays a melody called the head. The musicians take turns improvising over the same chords, then come back to that melody at the end. What if you got to write the head?',
          'Try playing a few notes as the band comes in. JustJazz builds the melody around them. Listen for those notes in the solos and again when the band comes back together at the end.',
          'You can steer the tune with applause too. Clap after a line you like and the musician who played it will take it a little further. You might hear it again later, in a slightly different form.',
        ],
        figure: 'justjazz-form',
      },
      {
        title: '4. The band can play all night',
        heading: 'topic',
        text: [
          'By then the band could keep going on its own, like a wind-up toy. Sometimes it sounded like one too.',
          'I wanted something closer to a self-driving car. I could take the wheel whenever I felt like it, but if I sat back and listened, the ride should still be worth taking.',
          'So I put together a whole evening of music. The band shuffles through seven styles, from swing and blues to bossa nova and funk. Each tune gets an introduction and an ending. The room breaks into applause, and the next number begins.',
        ],
      },
      {
        title: 'How it got better',
        heading: 'detail',
        text: [
          'The first version was playing by the end of the first afternoon. I spent much of the remaining time listening for the moments when it sounded mechanical.',
          'I gave each instrument a turn in the spotlight. For each tune, the band invents a little musical idea, a motif, or borrows one from you. The challenge was getting a solo to go somewhere. I had the player introduce the idea, stretch it, then bring it to a satisfying close.',
          'I gave the trumpet room to breathe and let the swing get lazier as the tempo slowed. A couple of notes from you could slip into the melody as an ornament. Even the last note of your phrase could steer the next two bars.',
        ],
        figure: 'justjazz-iterate',
      },
      {
        title: 'How do you get someone to fall in love with jazz?',
        heading: 'chapter',
        text: [
          'I wanted a first-time player to be able to say, “Wait, that was mine.” On the line below the stage, your notes are solid. When the band builds on them, its notes are hollow. A dotted line leads all the way back to what you played, even if you missed the connection by ear.',
          'I wanted you to find your way around the band as easily as you could move up and down the keys. Each instrument has a colour. When the trumpet steps into the spotlight, the floor beneath it turns yellow. So do its notes and the keys it plays. You can follow a solo without reading a note of music.',
          'In New Orleans, I’d stop at a window to listen, then find myself walking into the bar. I drew a window behind the band and put you on the other side of it. As the playing picks up, more people on the street stop to listen and stay a little longer. You can see yourself drawing a crowd.',
          'I ended up with something I could use even when I was busy. Click the coffee cup and the keys disappear. The drums soften, the applause dies away and the piano carries one tune into the next while you work or eat. Play a note and you’re back onstage.',
        ],
        figure: 'justjazz-details',
      },
    ],
    tryIt: {
      text: ['JustJazz is free. Choose an instrument and play a few notes on your keyboard, or tap the keys on your phone.'],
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
    intro: 'Piko is a koala you wear on your chest. Pick up your phone and it might wiggle, make a sad little sound and wait for your excuse. I led a team of four at Carnegie Mellon to build this prototype. My job was to figure out how to make a hand puppet come alive without a hand inside.',
    hero: { src: '/media/works/piko/caught.mp4', poster: '/media/works/piko/caught-poster.jpg', alt: 'A student scrolls a phone with Piko worn on the chest; the koala wiggles, and the phone goes down' },
    sections: [
      {
        title: 'The idea',
        text: [
          'In the spring of 2025, everyone seemed to be talking about AI companions. Meanwhile, I kept seeing Labubu dolls clipped to people’s bags. I started imagining a world where everyone had an AI pet of their own, one they’d pick out and wear as part of an outfit.',
          '**Piko was our first attempt to bring one of those pets to life.** In our early sketches, we tried perching it on a shoulder and hanging it from a shirt. We settled on a little koala that hangs from your neck and rests against your chest.',
        ],
        mediaNarrow: true, // two tall sketches: at the text's width
        media: [
          { src: '/media/works/piko/concept-1.webp', alt: 'A found photo of a person in profile, with a shaggy orange creature scribbled on the shoulder', caption: 'Early sketches: a creature on the shoulder.' },
          { src: '/media/works/piko/concept-2.webp', alt: 'A found photo of a person taking a mirror selfie, with a black furry creature scribbled on the chest' },
        ],
      },
      {
        title: 'When Piko catches you scrolling',
        text: [
          'What would it feel like to have Piko pay attention to you throughout the day? We chose one familiar moment to try it out on — reaching for your phone.',
          'I could swipe away a screen time reminder without a second thought. I wondered how I’d feel if I had to explain myself to a disappointed koala.',
          'A camera under Piko’s chin spots the phone in your hand. After a few seconds, Piko wiggles and lets out a sad squeak.',
        ],
        mediaNarrow: true, // one square photo: at the text's width
        media: [
          { src: '/media/works/piko/fan-1.webp', alt: 'Looking down at Piko on a chest: the koala\'s face, and the small camera under its chin', caption: 'The camera sits under its chin.' },
        ],
      },
      {
        title: 'One tap to explain, two for quiet',
        text: [
          'Tap its head once and you have five seconds to explain. If Piko buys your excuse, it nods and gives you thirty seconds of peace. Otherwise, it shakes harder.',
          'The more expressive I made Piko, the more awkward it could be to wear in public. A koala shaking on your chest attracts attention from everyone around you.',
          'So we gave it a quiet mode. Tap twice on its head and it still notices your phone, but the reminder arrives as a private message. Sometimes the most useful thing those little arms can do is stay still.',
        ],
        figure: 'piko-taps',
        mediaNarrow: true, // one square photo: at the text's width, not the wide one
        media: [
          { src: '/media/works/piko/fan-6.webp', alt: 'Side view of Piko hanging on a black cord on a student\'s chest', caption: 'Worn on a cord, like a necklace.' },
        ],
      },
      {
        title: 'How much movement makes a personality?',
        text: [
          'Piko’s smile was fixed. I wanted a tilt of the head to look curious, a clap to feel joyful, a wave to seem shy and a shake to show anger.',
          'Each gesture raised a question about the skeleton. Could the arms move together? Could Piko turn its head while keeping its arms still? Those decisions would determine how many servos I needed. Choosing a model meant finding one small enough to fit inside the puppet and strong enough to move it.',
          'I settled on two degrees of freedom. One servo turns the head, and a second drives both arms together. I paired each gesture with a quiet sound, and my teammates worked them into the interaction.',
        ],
        media: [
          { src: '/media/works/piko/mood-1.mp4', poster: '/media/works/piko/mood-1-poster.jpg', alt: 'Piko on a desk, tilting its head, curious', caption: 'Curious.' },
          { src: '/media/works/piko/mood-2.mp4', poster: '/media/works/piko/mood-2-poster.jpg', alt: 'Piko on a desk, clapping its arms, happy', caption: 'Happy.' },
          { src: '/media/works/piko/mood-3.mp4', poster: '/media/works/piko/mood-3-poster.jpg', alt: 'Piko on a desk, turning its head and waving, shy', caption: 'Shy.' },
          { src: '/media/works/piko/mood-4.mp4', poster: '/media/works/piko/mood-4-poster.jpg', alt: 'Piko on a desk, shaking its head and arms, angry', caption: 'Angry.' },
        ],
        mediaRows: [4],
      },
      {
        title: 'A skeleton from scratch',
        text: [
          'How could I fit all that movement inside a hand puppet?',
          'We picked a koala because we liked its face. I picked a hand puppet because it already had a way in. I could slip a whole skeleton through the opening at the bottom and take it out again for repairs.',
          'The puppet gave me a fixed amount of space. Inside it, I had to fit two small computers, a camera, a speaker and two motors, then leave enough room for the head to turn and the arms to swing.',
          '**I designed the skeleton from scratch and 3D-printed hundreds of versions of its parts.**',
          'The frame had to be light enough to hang around someone’s neck and stiff enough to keep the gears lined up as the arms moved. Even the way I laid a part on the printer bed mattered. The same shape could snap along a layer line if I printed it in the wrong direction.',
        ],
        mediaAfter: 1,
        mediaRows: [1, 2],
        mediaLast: 1,
        media: [
          { src: '/media/works/piko/apart.webp', alt: 'Piko laid out on a wooden table: the koala hand puppet, a power bank, and the white printed skeleton with its camera, computers and cables', caption: 'The puppet, the power bank, and the skeleton that goes inside.' },
          { src: '/media/works/piko/skeleton.webp', alt: 'The assembled skeleton, rendered on black: the head on top, the arms on their track, the frame for the computers below', caption: 'The head, the track for the arms and the frame for the two computers.' },
          { src: '/media/works/piko/parts.webp', alt: 'Rendered parts on black: generations of printed pieces laid out, and the skeleton pulled apart', caption: 'Successive versions of the parts and an exploded view of the assembly.' },
        ],
      },
      {
        title: 'What it takes to clap',
        text: [
          'To get both paws to meet in a clap, I mounted each arm on one of two interlocking gears. A single servo could then swing the arms in opposite directions. The timing worked, but the arms wobbled.',
          'I added a curved track to steady each arm as it swung. That took up precious space inside the puppet. Then I realized I could build the tracks right into the servo housing and let one part do both jobs.',
          'Every time I changed a part, I had to get back inside to test it. So I designed the whole assembly to come apart and go back together, over and over.',
        ],
        figure: 'piko-arms',
      },
      {
        title: 'How Piko works',
        text: [
          'From under Piko’s chin, the camera looks down at your hands. We fine-tuned YOLOv8 on images taken from that angle so it could spot a phone in your hand. The model ran on a laptop connected to Piko’s camera feed.',
          'The diagram traces three paths through the system. Piko notices the phone and wiggles. Tap once and your spoken excuse goes to Gemini. Tap twice and reminders go quietly to your phone.',
          'Along the way, we found that playing sounds interfered with the motors on a single Raspberry Pi Zero, so we gave the servos a board of their own.',
        ],
        figure: 'piko-system',
        media: [{ src: '/media/works/piko/dataset.webp', alt: 'A grid of dark photos of a hand holding a phone, seen from above, each phone boxed', bare: true, caption: 'Our training images from Piko’s point of view, with a box around each phone.' }],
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
  },
  'space-self-log': {
    title: 'Witness',
    thumb: '/media/works/space-self-log/cover.jpg', // the map's picture: the rooms plan, still, with a pie of what was done in each room and the counts beside it, so it reads as data
    reel: ['fig:witness-log@1', '/media/works/space-self-log/device-side.webp@.6', 'fig:witness-rooms@.8'], // a day of its log replayed; the iPhone on its mount; the rooms of the study, by count and by activity
    years: 'Spring 2026',
    intro: 'Could my personal AI agent understand me better if it could see how I spend my day? I built Witness to find out. It turns images from a wearable camera into notes about my daily routines and adds them to the agent’s memory. For my master’s thesis at Carnegie Mellon, I lived with Witness for three weeks to see what it picked up on and where it got me wrong.',
    hero: { src: '/media/works/space-self-log/frame.webp', alt: 'A blurred frame from the chest camera' },
    opening: ['witness-log'],
    sections: [
      {
        title: 'The idea',
        text: [
          'In early 2026, OpenClaw took off. It was a personal AI agent you could run on your own computer. What excited me was the idea that the longer I lived with it, the better it would get to know me.',
          'It could read my calendar, search my files and remember our conversations. But everything it knew about me came from my digital life. How would it ever know that my coffee goes cold once I start working?',
          'I wondered what it could do with a glimpse of the rest of my day. An empty hour on my calendar might find me halfway through cooking dinner. If my agent could see that, would it know to hold off on a message until I was back at my desk?',
          'OpenClaw kept its memories in a folder of plain text files. A vision model could already describe a photograph in a few sentences. What if I let a camera add notes to that same folder?',
        ],
        figure: 'witness-memory',
      },
      {
        title: 'Giving it eyes',
        text: [
          'I wanted to give my agent a first-person view of my day. So I wore an iPhone 13 on my chest, where I could soon forget it was there.',
          'I wanted to catch the moments when something happened. Sending the vision model a picture every second would quickly get expensive and slow it down. At my desk, a hundred nearly identical pictures might tell it little more than one.',
          'But if I spaced the pictures too far apart, I might miss a quick trip to the kitchen. So I used adaptive sampling. The camera adjusted how often it took pictures based on motion and sound.',
          'At a quiet desk, the camera took a frame every twelve seconds. When I stood up or someone spoke, it took one every two seconds, then gradually slowed down. From each scene it kept the clearest frames that showed something new.',
        ],
        mediaAfter: 1,
        mediaNarrow: true,
        media: [
          { src: '/media/works/space-self-log/device-side.webp', alt: 'The iPhone on a grey neck mount, from the side', caption: 'The iPhone on its neck mount.', tiny: true },
        ],
        figure: 'witness-capture',
      },
      {
        title: '157 hours, 39 lines',
        text: [
          'Adaptive sampling helped me decide when to look. I still had to decide **what was worth remembering.**',
          'A cup of coffee on my desk might mean very little on its own. But if I kept leaving it untouched whenever I got absorbed in work, that might tell my agent something about me. How could it pick up on a habit like that without going through 157 hours of images every time we talked?',
          'The core of Witness was the pipeline I built to turn those images into three kinds of memory.',
          '**What happened?** A vision model wrote a short note for each scene. The agent could search roughly 2,700 notes whenever it needed a specific detail.',
          '**What mattered today?** As the notes came in, the system updated a daily summary. At the start of a chat, the agent could catch up on the last two days.',
          '**What kept happening?** Each night, the system used the day’s summary to update a profile of my habits. That profile was short enough for the agent to read every time it replied.',
          'By April 30, that version of me was **39 lines long**.',
        ],
        figure: 'witness-tiers',
      },
      {
        title: 'How I tested Witness',
        text: [
          'I kept a journal of my days and compared it with the notes and summaries Witness wrote to the agent’s memory files. Where did our accounts agree? What had it missed or misunderstood?',
          'I also talked to my agent through a messaging app. I wanted to see whether knowing what I’d been doing away from my computer made our conversations any more useful.',
        ],
      },
      {
        title: 'Where my life happens',
        text: [
          'I also wanted to see which parts of my day showed up most often in the logs. I counted the entries by room and activity, then plotted the results on a floor plan of my apartment.',
          'More than half of those entries landed in my home office. The kitchen came next. The living room and dining area barely registered.',
          'The camera paid more attention when things changed, so counting notes couldn’t tell me how many hours I spent in each room. What I could see was a route I kept tracing late at night. Desk, kitchen, a snack and a drink, back to the desk.',
        ],
        figure: 'witness-rooms',
      },
      {
        title: 'Things I never told it',
        text: [
          'The agent noticed that what I drank seemed to follow what I was working on. Espresso when I switched to design. Tea when I sat down to read logs. And that cup by my keyboard? I’d forget about it until I stopped working.',
          'One afternoon I was away for hours. When I got back, the agent asked if I’d been climbing.',
          'I had. It had pieced together a gap in the record, the rhythm of my week and a few questions I’d once asked about climbing.',
          '**It had guessed right about something it hadn’t seen.**',
        ],
      },
      {
        title: 'A habit I never had',
        text: [
          'Another day, it got something wrong while I was right in front of the fridge. The agent sent me a message about cleaning the refrigerator coils. I was rearranging the contents of my fridge.',
          'That would have been easy enough to correct in a chat. Then I found the same mistake in my profile.',
          'After several rounds of summarizing, cleaning the coils had become evidence of a pattern of home maintenance. The profile even gave the pattern a count. Six of the last seven sessions.',
          'I could read that number, but I couldn’t follow it back to the frame that started it all. How was I supposed to fix a memory if I couldn’t see where it came from?',
        ],
        figure: 'witness-profile',
        mediaAfter: 3,
      },
      {
        title: 'What I would design differently',
        bullets: [
          'I’d link each claim in my profile to the notes and images behind it so I could see how the agent reached that conclusion.',
          'I’d build a feedback loop into the pipeline. If I said, “I was just rearranging the fridge,” the agent would immediately correct its memory and update every summary that carried the mistake forward.',
        ],
        text: [
          'Witness picked up on habits I’d never mentioned. It also misread plenty of what it saw. But my biggest takeaway came when I read through the 39 lines of my profile. Even when a detail was accurate, I often wondered what good it would do my agent to know it. If it knew I drank tea while reading logs, how would that change the way it helped me?',
        ],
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
    years: 'Fall 2024',
    intro: 'How much data is in a slice of bread? To a scanner, about two megabytes. To Bread Reader, a 150-byte poem. When visitors pushed the lever down, a language model turned words hidden in their slice into a poem. A voice read it aloud through my laptop speakers.',
    hero: { src: '/media/works/bread-reader/machine.webp', alt: 'Bread Reader at the exhibition, from above: a stripped toaster wired to a handheld scanner along its side, a slice in its slot, another slice on the table' },
    reel: ['/media/works/bread-reader/machine.webp@1', '/media/works/bread-reader/letter.webp', 'fig:bread-decode'], // the machine, what it prints (the slice in letters, its poem, the name; redrawn from the print template), the slice read as data, live
    sections: [
      {
        title: 'The idea',
        text: [
          'In the fall of 2024, I took a studio called Waste Machines at Carnegie Mellon. We collected discarded electronics and studied how they became waste. For our final project, we had to use what we’d collected to make a work of **Discursive Design** — an object that would get people talking about e-waste.',
          'I started to wonder about the files we leave behind on old hard drives. Could data itself be a kind of e-waste?',
          'Among the things we’d collected were hard drives, a network storage device (a NAS) and a $10 toaster. The NAS had two slots for the drives, just like the two slots for bread in the toaster. I imagined swapping what went into them. What if I could toast a hard drive and read a slice of bread?',
          'By then, large language models were everywhere. The same stuff I’d been thinking of as waste was also what fed these models. Data was their daily bread.',
          'So why not make breakfast for a language model? Looking at a slice of bread, I could almost believe the data was already there. Each slice had its own pattern of tiny holes, like a message written in code.',
        ],
        figure: 'bread-slices',
      },
      {
        title: 'One push, three jobs',
        text: [
          'What I liked about the toaster was how common it was. So many people push that lever down every morning that I could invite them to take part without saying a word. I just had to figure out how to scan a slice of bread in that one familiar motion.',
          'I strapped an old handheld scanner to the side of the toaster and wrapped the lever in aluminum foil. The foil conducts electricity, so I could use it as a touch sensor. The scan started the moment a visitor touched the lever.',
          'The tricky part was that the scanner only reads while its roller is turning. Normally, I’d roll it across a page. Here the bread moved past the scanner, but the roller stayed still.',
          'I used pulleys to turn the roller as the lever went down. At the bottom, the lever pressed a button to end the scan. **As far as the scanner knew, it had just rolled across a page.**',
        ],
        figure: 'bread-scanner',
        mediaAfter: 2,
        mediaRows: [1, 1],
        media: [{ src: '/media/works/bread-reader/side.webp', alt: 'The finished machine on a desk: a stripped toaster with a slice standing in its slot, the foil-wrapped lever on its side, blue bands round its pulleys, the handheld scanner strapped along it, and a bag of bread beside it', caption: 'The machine: the toaster, its foil-wrapped lever, and the scanner strapped along its side.' }, { src: '/media/works/bread-reader/lever.mp4', poster: '/media/works/bread-reader/lever-poster.jpg', alt: 'Close-up of the machine\'s side: a hand presses the foil-wrapped lever down, and the blue bands turn the pulleys and the scanner\'s roller', caption: 'Pushing the lever turns the scanner\'s roller.' }],
      },
      {
        title: 'How could I find a word in bread?',
        text: [
          'I was learning to code at the time, and this became my own little exercise in data cleaning. I had two megabytes of pixels. What could I keep that would make one slice read differently from the next?',
          'I decided to use each hole as a starting point for a word. I turned the scan into a small grid of gray squares and filtered out the background and the holes themselves. Then I gave each remaining square a letter, from A for the darkest shade to Z for the lightest.',
          'That left me with a handful of letters around each hole. I wrote a program to look through 5,000 common English words and keep the ones it could spell with those letters.',
        ],
        figure: 'bread-decode',
      },
      {
        title: 'What the model got for breakfast',
        text: [
          'The slice above gave me fourteen words. One of them, as luck would have it, was FEED.',
          'I wanted to hear how much of the bread would survive in the poem. So I asked GPT-3.5 to use every word exactly as my program found it, in the same order, and fill in the gaps with short lines of verse. I used capitals so visitors could spot the words their slice had contributed.',
        ],
        figure: 'bread-poem',
      },
      {
        title: 'Then the toaster spoke',
        text: [
          'I wanted visitors to hear what their slice had to say while they were still standing at the toaster. I was amazed at how natural text-to-speech had started to sound in 2024. I used OpenAI’s voice to read the poem through my laptop speakers.',
          'At the exhibition, everything from the first touch of the foil to the last line of the poem ran automatically. Visitors could also print their poem and take it home, with a portrait of their slice drawn in letters and symbols above it.',
          'Every time I post something online, I make a little more of the data that can end up feeding a language model. What I liked about the toaster was that, for once, **I could see my own hand feeding it.**',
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
    intro: 'Select text anywhere on your Mac and bring up Risee. It puts a ring of LLM-powered tools around your selection. You can translate the text, get an explanation, polish the wording, and more. I originally designed Risee for people who switch between languages. The words you look up stay on screen so you see them again. The name Risee blends “re-see” and “rise”.',
    opening: ['risee-orbit', 'risee-screen'],
    hero: clip('hero', 'A sentence selected in an article; the quick panel opens beside it with its rings of actions and languages, and translates it'),
    sections: [
      {
        title: 'The idea',
        text: [
          'English is not my first language. When I read, I often want to know what a word means in a particular sentence. When I write, I want to know if there’s a more natural way to say something.',
          'In 2024, I turned the prompts I used most into a few bots on Poe, one for reading, one for writing, and one for translation. Each had its own chat. Every time I needed help, I had to leave what I was reading or writing and switch to the right bot. Later, if I wanted to revisit a word, I had to remember which chat I’d seen it in.',
          'That gave me the idea for Risee. What if I could bring all those tools right to the text I was working on? And what if the words I looked up stayed in sight as I kept reading?',
        ],
        figure: 'risee-idea',
      },
      {
        title: 'From a prompt to an Action',
        text: [
          'Looking at my prompts on Poe, I noticed how little they changed from one request to the next. That gave me a rule for the first version of Risee. Whenever I found myself asking an LLM to do the same task over and over, I could turn it into a little tool. I called it an Action.',
          'Take translation. I wrote the prompt once and left two blanks in it: “Translate [selected text] into [target language].” Risee fills in the first blank with whatever I select. The model can tell what language it’s in, so the only language I need to choose is the one I want to read.',
          'Translation was just one Action. Whenever I selected text, I had two choices to make. What did I want to do with it, and in which language?',
        ],
        figure: 'risee-actions',
      },
      {
        title: 'Two rings around your words',
        text: [
          'Two choices. But how quickly could I make them? I wanted to look up a word without losing my place or breaking my train of thought.',
          'First, I wanted Risee to open right where I was reading. In any app, I select a word and press ⇧⌥Space. Risee opens at my cursor.',
          'In the third version of Risee, I gave each choice a ring — Actions on the inner ring, languages on the outer ring.',
          'With the rings in place, I can navigate both without taking my hands off the keyboard: hold ⌥, use the arrow keys to pick an Action, and press Return. Risee uses the selected text and the languages I use most, including my native language, to guess which language I want. The outer ring rotates to line it up with my Action, so I can see the pair at a glance. If the guess is right, I just press Return again.',
          'Only after I’d worked out how it all fit together did I realize how cool those two rings looked moving around my words.',
        ],
        figure: 'risee-rings',
      },
      {
        title: 'See which words match',
        text: [
          'Whatever Action I chose, I often found myself looking back and forth between the original and the result. How did this word get translated? Which paragraphs did this sentence in the summary come from? How did Risee rephrase this part of my draft?',
          'A word can turn into a phrase, and several paragraphs can become a single sentence. It occurred to me that I could ask the LLM to trace those connections, too.',
          'Now I can select text on either side and see the corresponding passage light up on the other. One click saves the pair as a bookmark.',
          '**I ask with a click. The model answers with a highlight.**',
        ],
        figure: 'risee-match',
      },
      {
        title: 'The eyes',
        text: [
          'The first time I look up a word, I want the answer right away. The next time I see it, **I want a moment to remember it myself.**',
          'So I took the answer I’d just highlighted and blurred it. A small floating panel keeps the words and phrases I’ve looked up in sight, with the translations in my native language blurred until I hover over them.',
          'When I drag the panel to the edge of the screen, it folds into a pair of eyes. I hover over them to see my words again, and they fold back up when I move away.',
          'The panel stays on screen as I work. Every so often, a word catches my eye. I get the repetition I need to remember it without ever sitting down to study.',
          'That’s the “re-see” in Risee.',
        ],
        figure: 'risee-eyes',
      },
      {
        title: 'Less, each time',
        text: [
          'From March 2025 to the end of 2026, I built Risee four times. It took all four versions to learn how to get out of my own way.',
          'At one point, Risee sent me review cards on a schedule. I also tried having it write me a story every day using the words I’d looked up. I’d set out to make it easier to read, and somehow I’d given myself homework.',
          'I wanted to see those words again without having to set aside time to study them. So I replaced the scheduled reviews with that little pair of eyes at the edge of my screen.',
          'I was learning Electron and Swift, and I kept switching between them as I rebuilt Risee. Most recently, I rewrote it in Swift and open-sourced it.',
          'My friends and I still use it every day.',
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
    intro: 'Nightshift lets you DJ with the music you’re already listening to on your Mac. Two decks slide out of the notch at the top of your screen. Pick your music source, whether it’s Spotify, Apple Music, or a browser playing YouTube. You can scratch, loop a beat, and mix one song into the next.',
    opening: ['nightshift-screen'],
    reel: ['fig:nightshift-screen@1', 'fig:nightshift-touch@.5', 'icon@.42'], // the page's own figures, live
    hero: { src: '/media/works/nightshift/app-icon-mac.png', alt: '' }, // unused: the opening replaces it
    sections: [
      {
        title: 'The idea',
        text: [
          'I loved watching DJs at work. Both hands flying across the decks, and somehow it all sounded good. I wanted to know what that felt like.',
          'I recently watched a film called Club Kid, about a ten-year-old boy who becomes a DJ and calls himself Nightshift. Watching him, I thought, maybe I could give it a try too.',
          'The professional DJ software I looked at felt intimidating. Before I could even get my hands on the music, I’d have to put together a separate library of tracks. I just wanted to play around with whatever I was listening to while I worked, or try a few tricks when friends came over.',
        ],
        figure: 'nightshift-idea',
      },
      {
        title: 'The trackpad is the record',
        text: [
          'Watching a DJ scratch a record, I recognized the back-and-forth motion. I did it every day with two fingers on my MacBook’s trackpad.',
          'In Nightshift, I hover over a record and rest two fingers on the trackpad to stop it. I slide them up and down to scratch, then lift them to let the music pick up speed again.',
          'With my other hand, I hold D to cut the sound and release it to bring it back. Now both hands are busy.',
        ],
        figure: 'nightshift-touch',
      },
      {
        title: 'Out of the notch',
        text: [
          'Most of the time, though, I’m listening while I work. When a song makes me want to play along for a few seconds, I want the decks within reach and out of the way.',
          'That’s when I thought of the notch.',
          'I hover over it and the decks drop down. When I move away, they tuck back in, leaving a spinning record on the left and a level meter or countdown on the right.',
        ],
        figure: 'nightshift-notch',
      },
      {
        title: 'It borrows one app\'s sound',
        text: [
          'From the start, I wanted to DJ with whatever was already playing on my Mac, no matter which app it came from. How could I get that sound onto the decks?',
          'macOS lets me route the sound from one app through Nightshift and mute the original output. I can start a song in my music player and use the decks to cut the bass with EQ, sweep a filter, or add echo.',
          'To loop a beat or scratch it, I need to be able to go back to it. So Nightshift keeps the last four minutes of audio in memory.',
          'My music player keeps moving forward. Under my fingers, the music can go either way.',
        ],
        figure: 'nightshift-tap',
      },
      {
        title: 'A minute behind',
        text: [
          'I could go back and scratch a beat, but how could I speed up a song if I was already playing the latest audio my music player had sent me?',
          'Mixing raised the same question. I needed the beginning of the next song while I was still playing the end of this one.',
          'So I gave my music player a one-minute head start.',
          'Now I have a minute of music ahead of me in memory, so I can speed up without immediately catching up to the player. By the time the player starts the next song, I still have a minute left on the first deck. As the new song comes in, I can cue it up on the second deck, match the tempos, and mix the two together.',
        ],
        figure: 'nightshift-minute',
      },
    ],
    tryIt: {
      text: ['Nightshift is free and open source. Try the decks in your browser first, with a short tour of a first mix. On a Mac, download it from the site or install it with Homebrew; it needs macOS 14.2 or later.'],
      code: 'brew install --cask c-hri-sw-u/nightshift/nightshift',
      links: [{ label: 'Try it in your browser', url: 'https://nightshift.gochris.work' }, { label: 'Source', url: 'https://github.com/c-hri-sw-u/Nightshift' }],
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
  // From the outline in map-facts.ts ('rethinking-rabbit-r1'). The R1's screens are rebuilt in code from the Figma file (Rabbit*). Draft.
  'rethinking-rabbit-r1': {
    title: 'Rethinking Rabbit R1',
    years: 'Fall 2024',
    intro: 'The Rabbit R1 is a pocket-sized AI assistant. Hold down a button, ask it a question and it talks back. After the initial buzz, I soon stopped hearing about it. But it got me thinking about how we interact with AI. I wondered what it could do for me when I didn’t quite know what to ask. In 2024, I redesigned the R1’s interface and the logic behind its conversations.',
    hero: { src: '/media/works/rethinking-rabbit-r1/tokyo.webp', alt: 'The R1 screen: a dialogue about the first day of a trip in Tokyo, linked to weather, GPS and schedule widgets' },
    reel: ['fig:rabbit-opener@1.2', 'fig:rabbit-loop@.8'], // the R1 with its wheel of replies, live and turnable (its other screens are the same device again); the loop of Input, Memorize, Stimulate, each step lighting
    opening: ['rabbit-opener'],
    sections: [
      {
        title: 'The idea',
        text: [
          'When I saw what Rabbit had planned for the R1, I kept thinking I could already do most of it on my phone. Order food, call a ride, play music. What I loved about the little orange box was the scroll wheel under my thumb and the button on its side.',
          'At the time, most of my exchanges with AI followed a pattern I called A–A. Ask–Answer if I had a question, Ask–Act if I wanted something done. Either way, I had to come up with the request.',
          'With a friend, I can start with a vague idea and figure out what I want as we talk. **Could I design that part of the conversation into the R1?**',
        ],
        mediaRows: [2],
        media: [
          { src: '/media/works/rethinking-rabbit-r1/keynote.webp', alt: 'On stage, a wall lists the R1 features shipped in summer 2024, in development and planned', caption: 'Rabbit’s plans for the R1, summer 2024.' },
          { src: '/media/works/rethinking-rabbit-r1/anatomy.webp', alt: 'The R1 in a hand, labelled: touch screen, camera, wheel, button, mic and speaker, GPS and other sensors', caption: 'The scroll wheel and the side button on the original R1.' },
        ],
      },
      {
        title: 'Maybe pepperoni?',
        text: [
          'My professor, Paul Pangaro, used a pizza order to explain this difference. In my sketch, the R1 offers three pizzas. I pick pepperoni, and dinner is on its way.',
          'With a friend, “maybe pepperoni” is just the beginning. They want mushrooms. I hate mushrooms. We settle on half and half, and now I’m hearing about a local place I didn’t know existed.',
        ],
        figure: 'rabbit-pizza',
      },
      {
        title: 'What changed while we talked?',
        text: [
          'We’d worked out what we wanted over the course of the conversation. I recognized that back-and-forth in a diagram by Dubberly Design Office and Paul Pangaro, based on Gordon Pask’s Conversation Theory. Each turn changes what the other person brings to the next.',
        ],
        media: [
          { src: '/media/works/rethinking-rabbit-r1/pask.webp', alt: 'Gordon Pask’s hand-drawn diagram of two participants exchanging descriptions', caption: 'Gordon Pask’s Conversation Theory, 1976.', small: true },
        ],
      },
      {
        title: 'Input, Memorize, Stimulate',
        text: [
          'What I took from Pask was that a conversation changes both sides as it unfolds. To design for that kind of exchange, I traced what would have to happen between one turn and the next.',
          '**Input → Memorize.** I started with the idea of a goal from Conversation Theory. Depending on what I wanted to do, the R1 would draw on my location, my calendar or what the camera saw to build context. I was designing for this in 2024, months before the term “context engineering” caught on.',
          '**Memorize → Stimulate.** In Conversation Theory, people develop a shared language through repeated exchanges. For the R1 to learn what I meant over time, it would need memory. My thinking in 2024 was that I should have a say in how it used that memory. So I designed a switch to control how far back it could look.',
          '**Stimulate → Input.** I took another idea from Conversation Theory — a conversation can introduce new possibilities and prompt action. That’s what intrigued me about the R1’s scroll wheel. Instead of stopping at a single answer, I could turn the wheel to explore what else I might do. My choice would become the next input.',
          'That’s how I arrived at my model of conversation for the R1 — **Input, Memorize, Stimulate**.',
        ],
        figure: 'rabbit-loop',
      },
      {
        title: 'A glance at a time',
        text: [
          'How much of that back-and-forth could I fit on the R1’s tiny screen? At 2.88 inches, I had to decide what deserved a permanent place, what could come and go, and what could wait until I asked for it.',
          '**Input.** I wanted to see at a glance what the R1 was basing its answers on. I gave each source its own little tile. Weather, location and calendar tiles appear only when they’re relevant. Dotted lines and moving arrows show how information flows from one tile to another and into the conversation.',
          '**Memorize.** The one thing I always wanted within reach was the memory slider on the left edge. I could switch from long to short memory the moment a conversation got personal. In 2024, context windows were tight, so being selective also left more room for what mattered right then.',
          '**Stimulate.** When I’m ready for an answer, a double press of the side button brings up a list of possibilities. I curved the list around the right edge of the screen so the options scroll past the pointer as I turn the wheel beside them.',
        ],
        figure: 'rabbit-sizes',
        mediaAfter: 1,
      },
      {
        groupTitle: 'A trip to Japan in four scenes',
        title: '1. A rainy day at home',
        heading: 'topic',
        text: [
          'I’m home, getting ready for a trip to Japan. It’s pouring outside, and the R1 suggests I spend the afternoon learning a little Japanese.',
          'I decide to give it a go. I want to pick up where I left off the next time we practice, so I slide the switch to Long Memory.',
        ],
        figure: 'rabbit-memory',
      },
      {
        title: '2. My first afternoon in Tokyo',
        heading: 'topic',
        text: [
          'Now I’m in Tokyo. The R1 tells me it’s sunny and I’m free until six.',
          'I can follow the dotted lines from the underlined words back to the forecast and my calendar. A map has joined them now that the R1 is suggesting places nearby.',
        ],
        figure: 'rabbit-process',
      },
      {
        title: '3. Where should I go?',
        heading: 'topic',
        text: [
          'I’ve got a few hours to spare and no particular destination in mind.',
          'I double-press the button. As I turn the wheel, one place comes into focus while the others stay in sight. I can stop at Omotesando Hills, tap to read about it, or keep turning.',
        ],
        figure: 'rabbit-wheel',
      },
      {
        title: '4. What if I just want to wander?',
        heading: 'topic',
        text: [
          'I could keep spinning that wheel all afternoon and still be choosing from a list. So I tried holding the button down instead. Now it’s the R1’s turn to ask a question.',
          'I tell it I’d rather wander. I have a whole week for sightseeing. “What catches your eye right now?” it asks.',
          'I point the camera down a narrow alley. There are lanterns and signs everywhere. As we talk, I start wondering how a tiny shop on a street full of tiny shops gets anyone to notice it.',
          'When the wheel comes back, one of the suggestions is to follow the lanterns and signs. **I’d started the afternoon wondering where to go. Now I knew what to look for.**',
        ],
        figure: 'rabbit-alley',
      },
    ],
    tryIt: {
      text: ['Try the two original Figma prototypes.'],
      links: [
        { label: 'Learn Japanese before a trip', url: 'https://www.figma.com/proto/YsZ5FjZWKdmdTpIgsEyiEF/Prototype-Final-Project---Rethink-Rabbit-R1?node-id=6204-452&scaling=scale-down&content-scaling=fixed&page-id=6114%3A115&starting-point-node-id=6204%3A483' },
        { label: 'Explore a new city', url: 'https://www.figma.com/proto/YsZ5FjZWKdmdTpIgsEyiEF/Prototype-Final-Project---Rethink-Rabbit-R1?node-id=6211-2493&scaling=scale-down&content-scaling=fixed&page-id=6211%3A2410&starting-point-node-id=6211%3A2489' },
      ],
    },
    info: [['Role', 'Concept, interaction and UX design, solo'], ['Course', 'History and Future of Interaction Design, Carnegie Mellon University, with Paul Pangaro'], ['Year', 'Fall 2024'], ['Tool', 'Figma'], ['Status', 'Design concept, not built']],
  },
  // From the outline in map-facts.ts ('playground-os'). The kitchen is the Figma prototype's own frames, played with its Smart Animate (PlaygroundRun).
  'playground-os': {
    title: 'Playground OS',
    reel: ['/media/works/playground-os/frames/program-02.webp@1.25', '/media/works/playground-os/sketch-white.webp@.55'], // the program over the counter, the whole frame with its header (the moment 1-9 shows); the playground sketch it all came from (1-5 is see-through: on white here, so A's dark map can show it)
    years: 'Fall 2024',
    intro: 'Inspired by Alan Kay’s vision for the Dynabook, I imagined an operating system that would make creating things as easy as consuming them. Playground OS works like a children’s playground. Anyone can take apart a tool someone else made, put the pieces together in a new way and share the result for the next person to build on.',
    hero: { src: '/media/works/playground-os/frames/program-02.webp', alt: 'In the kitchen, a program of blocks over the counter: a camera, an Ingredient Inspector, Chinese recipes and a Smart Filter, wired together; you ask about spicy dishes and the assistant answers' }, // the whole frame, header and all, of the moment 1-9 shows (1-9 stays the cover, first in the reel)
    sections: [
      {
        title: 'The idea',
        text: [
          'In 2024, I had a week or two to take an idea from the history of interaction design and prototype something new. I chose a drawing from Alan Kay’s 1972 paper, “A Personal Computer for Children of All Ages.”',
          'Two kids are sitting on the grass with their Dynabooks, learning physics as they play a game. What struck me was how familiar the computers looked. Fifty years later, tablets looked a lot like the ones Kay drew. But so much of what I saw people doing on them came down to watching, scrolling and shopping.',
          'Kay imagined a computer that would help you grow and grow with you. I wanted to design an operating system around that ambition. What would it take for someone who’d never written a line of code to make a tool of their own? (This was a few months before Andrej Karpathy coined the term “vibe coding.”)',
        ],
        mediaRows: [2],
        media: [
          { src: '/media/works/playground-os/dynabook-children.webp', alt: 'Kay’s drawing: two children sit on the grass, each with a Dynabook, playing a game together', caption: 'A Personal Computer for Children of All Ages, Alan C. Kay, 1972.' }, // 1-6 with its printed caption cut off
          { src: '/Assets/Works/Playground OS/1-1.webp', alt: 'A diagram of Kay’s idea: personal computing is computation and responsiveness, displaying and sensing; something that helps you grow and that you grow with; so an environment, with effective undo to encourage you to explore, and effective help', caption: 'My notes on Kay’s vision of a computer as a place to learn and experiment.' },
        ],
      },
      {
        title: 'Why a playground?',
        text: [
          'What stayed with me about Kay’s vision was the kind of place a computer could be. Somewhere I’d feel free to experiment because I could always start over, with other people’s work right there to learn from.',
          'That made me think of a playground. If my sandcastle collapses, I can smooth the sand over and try again. And right beside me, another kid might have figured out how to make a tunnel.',
          'I sketched a playground and worked out what I’d put in the dock. I’d need a shared space to find other people’s work. Data would be my sand, and functions would be the tools I used to shape it. For the playground equipment, I used programs. A whole program someone else had built could become a single block in mine.',
          'I designed the blocks so I could pull them apart and put them back together as often as I liked. That was my version of smoothing over the sand.',
          'One part of my sketch didn’t need a place in the dock. The trees, grass and insects were already there to explore. I wanted the world around me to be part of the operating system, too.',
        ],
        mediaAfter: 2,
        mediaLast: 1,
        mediaRows: [1, 1],
        media: [
          { src: '/Assets/Works/Playground OS/1-5.webp', small: true, alt: 'A pencil sketch of a playground among trees, its parts labelled: space, nature, materials, tools and equipments' },
          { src: '/Assets/Works/Playground OS/1-8.webp', alt: 'A table: each part of a playground, its examples, what it gives (help, undo, an environment), and the part of Playground OS it becomes, with its dock button', caption: 'From the playground to the OS, and the dock button for each.' },
        ],
      },
      {
        groupTitle: 'Making a recipe app in four scenes',
        title: '1. What’s for dinner?',
        heading: 'topic',
        text: [
          'For my Figma prototype, I imagined making dinner in XR. My kitchen counter becomes the workspace.',
          'The AI assistant can see I’m getting dinner ready and remembers I like trying new things. It brings up the Vietnamese dishes I looked at last time.',
          '“I have no idea what to cook, but not Vietnamese this time.”',
          'So it suggests I take a look at what people in the Cooking Community have been making lately.',
        ],
        figure: 'playground-context',
      },
      {
        title: 'A cue to reply',
        heading: 'detail',
        text: [
          'While I’m cooking, I want to know at a glance when the assistant is waiting for me. I gave each message a little spark whose color tells me whether to respond, keep reading or look for a key suggestion.',
        ],
        figure: 'playground-spark',
      },
      {
        title: '2. Has anyone made a tool for this?',
        heading: 'topic',
        text: [
          'I open the Space tab and browse the Cooking Community. A few dishes look so good that I join the Chinese Dishes group.',
          'Then I look down at my counter. Which of these dishes can I actually make with what I have? I ask the assistant if anyone’s built a program that can tell me.',
          '“Not yet.” But someone has made an Ingredient Inspector that can recognize ingredients in a photo. That gives me a place to start.',
        ],
        figure: 'playground-community',
      },
      {
        title: '3. Building my own recipe finder',
        heading: 'topic',
        text: [
          'I decide to build the missing tool myself. The assistant helps me find the pieces. I borrow the Ingredient Inspector from Equipments, pick up a camera and a Smart Filter from Tools, and find a collection of Chinese recipes in Materials.',
          'Putting them together is a form of visual programming. I draw a line from the camera to the inspector, then connect the ingredients it recognizes and the recipe collection to the filter. Now I can find recipes that match what’s on the counter.',
          'I want the program to take my health history into account, too. In the prototype, I bring up one concern — some of these dishes might be too spicy for me. The assistant suggests using my health data and food preferences. I add a second filter and wire those in, too.',
          '**The first filter knows what’s in my kitchen. The second knows something about me.**',
        ],
        figure: 'playground-build',
      },
      {
        title: '4. A recipe for me, a tool for everyone',
        heading: 'topic',
        text: [
          'I run the program and get stir-fried vegetables with chicken. Thirty minutes, just what I was hoping for. I save my program as Personalized Recipe Advisor, publish it in the community and open a video tutorial so I can cook along.',
          'I came here looking for one recipe. Along the way, I built a tool out of pieces other people had shared. **The next person can use it as it is, or take it apart and make something of their own.**',
        ],
        figure: 'playground-run',
      },
      {
        title: 'Beyond XR',
        text: [
          'Kay sketched the Dynabook as a tablet, a pair of glasses and even a wristwatch. I imagined Playground OS taking different forms too, depending on where I was and what I wanted to make.',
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
