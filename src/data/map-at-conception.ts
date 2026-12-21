// Earliest documented formulation in map-facts, work-pages and the works collection.
// A course term or first prototype is a proxy when no dated concept note survives.
type Grade = 0|1|2|3|4;
type Reading = [string, [Grade,Grade,Grade], [string,string,string]];
export const conception:Record<string,Reading> = {
  'risee':['By Mar 2025',[1,1,0],[
    'The 2024 Poe prompts exposed a gap: contextual answers were scattered across chats. The first Mac prototype dates the selection workflow.',
    'Bring a saved prompt to selected text and retain the result.','Language APIs and desktop selection were available by the first prototype.']],
  'lifeo':['Jun 2025',[1,2,0],[
    'Living abroad exposed the gap between translating a phrase and remembering it.','The proposed map and review reconnect phrases to everyday encounters.','Models could use supplied context and prepare review material.']],
  'lino-app':['Fall 2024',[2,2,0],[
    'The Memex exercise asked how reading could grow a network of concepts.','Selecting a term creates a linked card that can lead to another card.','A model could fill a term card then. Later agent editing and sync are outside this premise.']],
  'justjazz':['15 Dec 2026',[2,2,0],[
    'The written idea asks how a non-musician could join an improvising band.','Simple inputs become phrases the ensemble answers.','Browser audio and fast decisions with rule-based fallback were available.']],
  'nightshift':['Dec 2026',[1,1,0],[
    'The starting problem was trying DJ gestures without preparing a separate music library.','Scratching the active stream retains the role of a deck. The two-deck delay came later.','Mac process taps already supported per-app capture.']],
  'bold':['Summer 2025',[0,1,2],[
    'Climbers already photographed routes before resets. The first segmentation attempt dates this reading.','Extract holds from the photo to preserve a climb.','The 2025 pipeline broke across cameras, light and gyms. Reliable extraction needed a capability beyond that attempt. Later manual correction is excluded.']],
  'space-self-log':['Spring 2026',[3,3,2],[
    'What would a personal agent learn by seeing offline life?','An assistant becomes a continuous witness.','Everyday capture around bystanders calls for consent arrangements beyond a self-study.']],
  'rethinking-rabbit-r1':['Fall 2024',[3,3,2],[
    'The brief explored an unrequested premise: what if the device raised questions a traveller had not thought to ask?','The answerer takes the initiative and becomes the questioner.','Reliable multi-week recall and proactive use of mixed context were unresolved in the project.']],
  'playground-os':['Fall 2024',[3,3,2],[
    'The Dynabook exercise asks what happens if ordinary users author their own tools.','A consumer becomes a program composer.','The shared block market needs a compatible platform. The project notes support a platform gap, not a society-wide change.']],
  'aurora-house':['Mar 2021 · brief',[0,0,0],[
    'The competition brief specified zero-energy housing.','Domestic routines remain familiar.','Solar panels and prefabricated rooms were available. The later competition result is excluded.']],
  't1':['Summer 2024',[3,3,0],[
    'The internship explored a hypothetical companion living in an earphone case.','The accessory takes on a character and moves to a desk dock.','Screens, magnetic docks and voice assistants existed. A new combination alone does not imply a missing technology.']],
  'banana-exoskeleton':['Spring 2025',[0,0,0],[
    'The starting problem was bruised fruit in a backpack.','The role of protective packaging stays the same.','Parametric tools and printing were available. Collecting outlines was project work.']],
  'hill-making':['Fall 2023',[3,3,0],[
    'What if an expressive garden responded to the visitor?','A rock becomes a responsive participant.','Available sensors could trigger expressive output without reliably diagnosing emotion.']],
  'piko':['Spring 2025',[2,3,0],[
    'Phone overuse prompted the idea of a wearable companion.','A reminder becomes a creature that hears an excuse.','The initial interaction could use a camera, laptop, motors and model API. Fully standalone inference was not required.']],
  'bread-reader':['Fall 2024',[4,4,0],[
    'The studio proposal treated data consumption as eating.','A reader interprets bread as information.','Scanning, image processing and text generation were available. The eventual toaster build is not the test.']],
  'vive-towers':['Fall 2022',[3,4,4],[
    'The unfinished estate prompted a speculative city for 2030.','Resident votes govern spatial growth.','Self-building structures and collective token governance require different world assumptions. The date is 2022, not the scenario year.']],
};
