// Frozen v1 baseline: breadth, scope, creative layer, focus, closure, rationale.
// Count fields with independent design decisions by the maker. Tools, scenario topics
// and assumed systems do not count. Scope: bounded object, workflow, linked systems.
// Author-selected baseline, independent of shape and closure.
export const personalPicks = new Set(['lino-app', 'bread-reader', 'banana-exoskeleton', 'nightshift', 'justjazz']);
type Study = [0|1|2, 0|1|2, 0|1|2, 0|1, 0|1, string];
export const studies: Record<string, Study> = {
  'risee':[1,1,0,1,1,'Interaction design and Mac app engineering cover a complete selection-to-review workflow. Translation and speech come from existing services.'],
  'lifeo':[0,1,1,1,0,'One interaction design flow connects lookup, history, review and the map. The Figma screens describe AI features without developing the underlying models.'],
  'lino-app':[2,2,2,1,0,'Interaction design, data architecture and agent orchestration connect shared objects, synchronization and reviewable edits across desktop and web.'],
  'justjazz':[1,1,2,1,1,'Interaction design and audio programming turn jazz improvisation rules into a playable band. Rules generate notes and a decision model chooses how the band replies to the player.'],
  'nightshift':[1,1,2,1,1,'Interaction design and audio software engineering cover one mixing workflow, from trackpad gestures to buffered playback and beat matching. A one-minute delay makes two tracks from one sequential stream available for mixing at the same time.'],
  'bold':[2,1,0,1,0,'Interface design, image segmentation experiments and 3D hold fitting support one route-recording workflow. The planned refinement server is excluded.'],
  'space-self-log':[2,1,1,0,1,'The self-study, sensing design and software engineering support one flow from capture to recall through an existing agent. The study reframes personal agent memory by extending it from digital records to observed daily life.'],
  'rethinking-rabbit-r1':[0,0,1,1,1,'Two scripted Figma scenarios explore a single conversational interaction. The device, memory and AI capabilities are assumed.'],
  'playground-os':[0,1,2,1,1,'The work focuses on interaction design across one kitchen workflow. Connecting blocks is the interaction being designed. The prototype assumes the underlying programming system.'],
  'aurora-house':[1,2,0,0,1,'Architectural design and construction coordination span the plan, interiors, facade and assembly. Team solar engineering is excluded from the personal contribution.'],
  't1':[1,0,1,1,1,'Industrial form and interaction design come together in one case and dock concept. The assistant and electronics are assumed.'],
  'banana-exoskeleton':[2,0,2,0,1,'Computer vision, computational geometry and fabrication produce one adaptive case. An optimized rib pattern and flexible spine let the case bend around different fruit shapes.'],
  'hill-making':[2,0,1,1,1,'Spatial analysis, physiological sensing and audiovisual interaction focus on a single site-specific installation study. The image and sound generators are existing tools.'],
  'piko':[2,0,2,1,1,'Mechanical design, electronics and interaction choreography focus on a single wearable prototype. A tap and spoken excuse change the puppet’s movements and determine when the next reminder comes.'],
  'bread-reader':[2,0,2,1,1,'Mechanical fabrication, circuit control and software turn one modified toaster into a reader. Lowering the lever drives the scanner, and a custom mapping turns bread pores into words for a poem.'],
  'vive-towers':[1,1,2,0,1,'Architectural design and computational form finding shape one estate proposal. The drawings connect a growth simulation to shared spaces. Sensing and token governance remain scenario assumptions.'],
};
export const complexity = [[4,4,6],[4,6,8],[6,8,8]];
