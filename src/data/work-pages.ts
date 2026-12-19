// The new long work pages, one scroll each, after humansize's: an intro and a hero, the idea, a few sections (one design
// decision each), how to try it, and the info. Drafted from the outline in map-facts.ts; every sentence must stand on
// that work's fact card. Shown only in the lab for now, at /lab/a/works/<id> and /lab/b/works/<id>.
export type Media = { src: string; poster?: string; alt: string; caption?: string };
export type PageSection = { title: string; text: string[]; media?: Media[]; figure?: 'risee-idea' | 'risee-actions' | 'risee-rings' | 'risee-match' | 'risee-eyes' | 'risee-versions' | 'nightshift-idea' | 'nightshift-touch' | 'nightshift-minute' | 'nightshift-tap' | 'nightshift-notch' }; // figure: drawn in code, shown in place of media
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
  opening?: ('risee-orbit' | 'risee-screen' | 'nightshift-screen')[];
  sections: PageSection[];
  tryIt?: { text: string[]; code?: string; links: { label: string; url: string }[] };
  info: [string, string, string?][]; // label, value, link
};

const R = '/media/works/risee';
const clip = (name: string, alt: string, caption?: string): Media => ({ src: `${R}/site/${name}.mp4`, poster: `${R}/site/${name}-poster.jpg`, alt, caption });

export const pages: Record<string, WorkPage> = {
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
