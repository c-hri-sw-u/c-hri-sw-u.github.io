// Independent editorial reading of map-cards.ts. Whole anchors and half steps.
// X asks what routine would change if the proposal were adopted as intended.
// Y follows the object actually designed, including intended form in a concept.
export const axisTrial = {
  x: [
    'Serve an existing activity without changing the routine.',
    'Change a step or tool within a familiar activity.',
    'Introduce a recurring practice or give someone a new role in a familiar setting.',
    'Change an everyday relationship or convention across activities.',
    'Depend on a different way of organizing collective life.',
  ],
  y: [
    'Software, information or an interface independent of a particular device.',
    'Digital behaviour designed around specific existing hardware.',
    'A digital system and a designed physical intervention carry equal weight.',
    'A designed object or installation whose behaviour depends on software.',
    'A material object or built space whose form carries the design.',
  ],
};
// No credit for implementation effort, publication, playfulness or medium of delivery.
export const trialScores:Record<string,[number,number,string,string]>={
  'risee':[0.5,0,'Readers still look up words while reading. The shortcut and review list remove steps.','The design lives in selection actions and a review interface on a standard Mac.'],
  'lifeo':[1,0,'Looking up a phrase now feeds a place-based review habit during familiar errands.','The design is a phone interface. The places on the map are content.'],
  'lino-app':[1.5,0,'Keeping notes is familiar. Reviewing agent proposals on a shared canvas changes how the writer develops them.','The canvas, linked objects and agent are software on existing computers.'],
  'justjazz':[1.5,0,'A listener can join the band as a player without learning an instrument. The change stays within a music session.','The musicians, graphics, sound and responses all run in a browser.'],
  'nightshift':[1,0,'Listeners can mix the stream they already play, without preparing a second library.','The decks are software. The notch and trackpad are existing parts of the Mac.'],
  'bold':[0.5,0,'Climbers already photograph routes and review them after the gym resets a wall.','The design is a digital record and editor. The holds and wall being photographed are not designed here.'],
  'space-self-log':[3,1.5,'Continuous observation makes a personal agent a witness to offline life, including encounters with bystanders.','Capture depends on a chest-mounted phone and sensing setup. The hardware is stock, while the logging system is custom.'],
  'rethinking-rabbit-r1':[2,1,'The assistant initiates questions and invites a traveller to investigate instead of waiting for a request.','The design changes interaction around the existing R1 wheel, camera and screen. The device is unchanged.'],
  'playground-os':[3,0,'The proposal turns everyday software users into authors who assemble programs from a shared market. Cooking is the example.','The design is a device-independent operating environment. XR illustrates one use.'],
  'aurora-house':[0.5,4,'Residents continue familiar domestic routines in a home built to meet its own energy needs.','The rooms, prefabricated modules, courtyard and facade constitute the design.'],
  't1':[1.5,3,'Docking a case gives a familiar accessory a second role as a desktop companion.','The form, screen position and dock are designed physical parts. The animated face gives them behaviour.'],
  'banana-exoskeleton':[0,4,'Carrying fruit in a bag stays the same. The case adapts to the fruit.','The printed ribs and flexible spine do the work. The optimization code is a design tool.'],
  'hill-making':[2,2.5,'Visitors enter a feedback loop with a garden through touch and bodily signals. The change is local to the visit.','A fabricated sensing stone and the projected response transform an existing hill. The hill itself predates the project.'],
  'piko':[2,3,'A wearer explains phone use to a companion that responds and negotiates a pause.','A custom skeleton, motors and wearable body enact the software’s responses.'],
  'bread-reader':[1,3,'A visitor tries a one-off ritual that questions data consumption. The work does not propose replacing daily meals or reading.','The rebuilt toaster, lever and scanner are central. The software translates the scan into a poem.'],
  'vive-towers':[4,3.5,'Residents collectively decide how their estate grows through proposals and token votes. That changes how a city is built and governed.','The designed lattice and inhabited spaces dominate the proposal. Growth rules also determine their form.'],
};
