// Live Y and comparison X. Lab uses map-at-conception.ts for the current X.
// Order: premise, logic, conditions | materiality, embodiment, situatedness.
export const rubric = [
  ['Premise','Established need','Under-served need','Real problem, proposed possibility','Hypothetical question','Fictional, metaphorical or critical premise'],
  ['Logic','Existing roles','Adjusted process','New connection','Roles redefined','Different underlying rules'],
  ['Conditions','Already supported','Minor external adjustment','New capability, platform or rule','Major infrastructure or social change','Different world assumptions'],
  ['Materiality','Software or information','Specific stock hardware','Physical and digital co-designed equally','Designed device or installation with software','Material form or built space'],
  ['Embodiment','Ordinary screen input','Expressive gesture or directed capture','Handle an object','Wear it or use the whole body','Enter or inhabit it'],
  ['Situatedness','Anywhere','Context adds meaning','Requires a type of setting','Depends on site geometry','Bound to a particular site'],
] as const;
type Grade=0|1|2|3|4;
type Six<T>=[T,T,T,T,T,T];
export const weighted:Record<string,{scores:Six<Grade>;notes:Six<string>}>={
 'risee':{scores:[0,1,0, 0,0,0],notes:[
   'Readers already look up words.','Selection and review become one workflow.','Existing APIs support it.',
   'Mac software.','Ordinary selection and shortcuts.','No specific setting.']},
 'lifeo':{scores:[1,2,0, 0,0,1],notes:[
   'Learners lose context across lookups.','Phrases connect to places and interest cards.','Supplied context was enough for available models.',
   'A phone interface.','Standard touch input.','Daily encounters give context, but no fixed location is required.']},
 'lino-app':{scores:[1,2,0, 0,0,0],notes:[
   'Moving context between notes and chat was cumbersome.','The agent proposes edits to the same objects a person arranges.','Tool use supported this by the agent release.',
   'Canvas and data model.','Standard computer input.','No physical setting required.']},
 'justjazz':{scores:[2,2,0, 0,1,0],notes:[
   'Could a listener improvise without instrumental training?','Rules connect simple input to a responsive ensemble.','Web Audio and decision models were available.',
   'Browser instruments.','Timing and rhythm make key presses expressive.','No venue required.']},
 'nightshift':{scores:[1,1,0, 0,1,0],notes:[
   'Mixing streamed music required preparation.','Buffering changes access to tracks within familiar DJ practice.','Mac audio capture already supported it.',
   'Virtual decks.','Finger motion controls scratching.','Works wherever the Mac is used.']},
 'bold':{scores:[0,1,0, 0,1,2],notes:[
   'Climbers already document routes.','A 3D wall extends photo records.','Manual correction covers limitations of local detection.',
   'The wall is input to a digital editor.','The climber logs by touch; a photograph is only for some routes.','A route needs a climbing wall, though logging and review work anywhere.']},
 'space-self-log':{scores:[3,3,2, 1,3,1],notes:[
   'What if an agent saw ordinary offline life?','An assistant becomes a continuous witness.','Routine observation around bystanders requires privacy and consent arrangements.',
   'Stock phone and chest mount.','The camera travels on the wearer’s body.','Surroundings supply evidence across many locations.']},
 'rethinking-rabbit-r1':{scores:[2,3,2, 1,2,1],notes:[
   'Travel prompts explore a more proactive assistant.','The answering device becomes the questioner.','Reliable cross-week memory and initiative were missing in 2024.',
   'Existing R1 hardware.','Wheel, button and camera require handling.','The city enriches exploration, while practice also happens before travel.']},
 'playground-os':{scores:[3,3,2, 0,1,1],notes:[
   'What if everyday users assembled their own software?','A consumer becomes a program author.','A compatible block platform and market would be needed.',
   'The OS concept is device-independent.','The scenario uses spatial selection and arranging blocks.','A kitchen illustrates the system without defining its scope.']},
 'aurora-house':{scores:[0,0,0, 4,4,4],notes:[
   'A brief called for zero-energy housing.','Domestic life keeps its existing logic.','Construction and energy systems were available.',
   'Built modules, facade and courtyard.','People inhabit the design.','Built on the competition site in Zhangjiakou.']},
 't1':{scores:[2,3,0, 3,2,0],notes:[
   'A familiar accessory prompts a companion concept.','The earphone case becomes a character.','Screens, docks and assistants already existed.',
   'A designed case and dock, even though delivered as renders.','People handle and dock the case.','Portable across locations.']},
 'banana-exoskeleton':{scores:[0,0,0, 4,2,0],notes:[
   'Fruit bruises in a backpack.','The case still protects fruit, regardless of the novel rib mechanism.','Printing and parametric tools were available.',
   'The passive shell does the work.','Hands open and load the case.','Portable and independent of place.']},
 'hill-making':{scores:[3,3,0, 2,4,3],notes:[
   'What if a garden responded to emotion?','Stone becomes a responsive participant.','Existing sensors and generators support an expressive response without clinical accuracy.',
   'A sensing stone and digital projections share the design.','Visitors walk inside and touch the stone.','The installation uses the geometry of rock caves.']},
 'piko':{scores:[2,3,0, 3,3,0],notes:[
   'Phone overuse motivates a companion experiment.','A reminder becomes a creature that accepts an excuse.','The demonstrated laptop-assisted prototype needs no external platform change.',
   'A fabricated puppet with motors and software.','Primarily worn on the chest.','Works across locations.']},
 'bread-reader':{scores:[4,4,0, 3,2,0],notes:[
   'A critical metaphor links eating to data consumption.','Bread pores become readable language.','The machine worked with available parts and services.',
   'A modified toaster and scanner controlled by software.','The visitor inserts bread and presses the lever.','The exhibition was a venue, not a requirement.']},
 'vive-towers':{scores:[3,4,4, 4,4,3],notes:[
   'An unfinished estate inspires a self-growing city.','Collective votes control spatial growth.','The proposal assumes self-building structures and a different governance system.',
   'The proposed lattice and inhabited spaces form the design.','Residents live in the intervention.','Growth depends on a suitable arrangement of towers.']},
};
export function weightedAxes([p,l,c,m,e,s]:Six<Grade>){
  return [(5*p+3*l+2*c)/40,(5*m+3*e+2*s)/40];
}
