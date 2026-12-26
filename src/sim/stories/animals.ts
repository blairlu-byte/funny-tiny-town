import type { Starter, World } from '../world.ts'
import { PLACES } from '../places.ts'
import type { Resident, TownEvent } from '../types.ts'

interface Bit { h: string; b: string; g: string; at?: string }
/** The goose. It has no name, as nobody has liked to ask. {a} is whoever was nearest. */
const GOOSE: (Bit & { at: string })[] = [
  { at: 'busstop', h: 'Goose Occupies Bus Shelter', b: 'The goose has taken over the bus shelter and is not letting anybody wait. {a} was turned away at nine with a sandwich, and at five past nine without one. It is the first time the shelter has been run to a timetable since 1994.', g: 'the goose took over the bus shelter and a sandwich belonging to {a}' },
  { at: 'bank', h: 'Goose Enters Bank, Joins Queue', b: 'The goose walked into the bank yesterday and waited its turn. {a}, who was behind it, says that it was better behaved than most, until the counter, where there was a disagreement about identification. It has been given an account to make it leave.', g: 'the goose opened a bank account ahead of {a}' },
  { at: 'church', h: 'Goose Baptised in Error', b: 'The goose was baptised on Sunday, having been in the right place and wrapped in a towel. {a} is its godparent and has been told that this is binding. The baby has been done since, and is said to have made less noise.', g: 'the goose was baptised, and {a} became its godparent' },
  { at: 'hall', h: 'Goose Sits In on Council', b: 'The goose attended a meeting at the town hall and sat in the chair belonging to {a}, who stood. Two motions were passed while nobody liked to object. The clerk has recorded the goose as “present, and very much so”.', g: 'the goose took {a}’s chair at the town hall and two motions were passed' },
  { at: 'tearoom', h: 'Tea Room Adds Goose to Staff', b: 'The goose has been working at the tea room, in that it is in there and nobody will sit down until it looks at them. {a} left a tip of 40p and was followed home. It is believed that 50p would have covered it.', g: 'the goose followed {a} home from the tea room over a small tip' },
  { at: 'police', h: 'Goose Released Without Charge', b: 'The goose was arrested on Tuesday following a complaint by {a}, and freed an hour later, when it was found to have been in charge of the cell for most of that time. The constable had been let out by a passer-by.', g: 'the goose was arrested on the word of {a} and took over the cell' },
  { at: 'salon', h: 'Goose Has Hair Done', b: 'The goose came out of the hairdresser’s on Friday looking much the same. {a}, who had the appointment, has not been seen to. The goose is understood to have talked throughout.', g: 'the goose took {a}’s appointment at the hairdresser’s' },
  { at: 'library', h: 'Goose Refuses to Leave Reference Section', b: 'The library has been closed since the goose settled in Reference. {a} went in for an atlas and came out with a different outlook. It is believed to be nesting on Volume 9, Garden to Hat.', g: 'the goose nested in the library, and {a} went in after an atlas' },
  { at: 'pond', h: 'Goose Returns to Pond; Reasons Not Given', b: 'The goose is back at the pond after some time away. {a} reports that it swam one length, looked at everybody in turn, and got out. The ducks have resumed whispering.', g: 'the goose came back to the pond and looked at {a}' },
  { at: 'garage', h: 'Goose in Back of Car, Expects to Be Driven', b: 'The goose has got into the back of a car belonging to {a} and appears to be waiting. {a} has driven it round the block twice. It has not been the right block. {a.They} {a.is} trying again after lunch.', g: '{a} was made to drive the goose around the block' },
  { at: 'theatre', h: 'Goose Joins Cast', b: 'The goose walked on during a rehearsal at the Playhouse and got a laugh. {a}, whose line it was, has asked for it to be written out. The director has instead given it a scarf and some of {a}’s part.', g: 'the goose was given part of {a}’s part at the Playhouse' },
  { at: 'square', h: 'Truce With Goose Lasts Until Biscuit', b: 'A truce with the goose was announced in the square at noon by {a}, who had been elected to go and talk to it. It ended at four minutes past, over a biscuit. {a} says that the goose had simply wanted it more.', g: '{a} negotiated a four-minute truce with the goose' },
]
const GOAT: Bit[] = [
  { h: 'Goat Eats Post', b: 'The goat belonging to {o} ate the second delivery on Thursday, including a letter to {a} marked “Urgent”. {o} has offered to describe the goat’s expression at the time, in case it is of help.', g: 'the goat ate an urgent letter to {a}', at: 'post' },
  { h: 'Goat Found on Roof, Seems Settled', b: 'The goat was seen on {a}’s roof at first light. It is not known how it got there or what it thinks of the tiles. {o} has asked it to come down and was asked by it, in effect, to come up.', g: 'the goat moved on to {a}’s roof' },
  { h: 'Goat Judges Flower Show by Eating Winner', b: 'The goat has awarded first prize in the flower show to {a}, by eating {a.their} entry and leaving the rest. {o} says that it has very high standards. The rosette was second.', g: 'the goat ate {a}’s winning flowers', at: 'church' },
  { h: 'Goat Attends School for Full Day', b: 'The goat spent Monday in class and was marked present. {a}, who was there to give a talk, says that it put its hoof up twice. {o} has been sent a report describing it as “bright, but eats”.', g: 'the goat attended school and was noticed by {a}', at: 'school' },
  { h: 'Goat Subpoenaed', b: 'The goat has been called as a witness by {a} in a matter concerning a hedge. {o} has asked whether it may have somebody with it. It has so far eaten the summons, which the court is treating as received.', g: '{a} called the goat as a witness, and it ate the summons', at: 'hall' },
  { h: 'Goat Wins at Whist', b: '{a} has lost £2 to the goat at whist. {o}, who was holding its cards for it, denied giving it any help. {a} says that it was the eyes, which went in different directions, so that you could not tell.', g: '{a} lost £2 to the goat at whist', at: 'pub' },
  { h: 'Goat Wears Hat Well', b: 'The goat has been seen about the town in a hat belonging to {a}. Several people have remarked on how much it suits it. {a} said that {a.they} had never heard anything of the kind when {a.they} wore it, and {o} said no.', g: 'the goat looked better in {a}’s hat than {a.they} did', at: 'square' },
]
const EATEN = [
  { h: 'Goat Eats Law', b: 'The rule that {law} is no longer in force, as the goat has eaten it. There was one copy. {a}, who had campaigned for it, was shown what was left, which said “that”. {o} described the goat as “more of an independent”.', g: 'the goat ate {a}’s bylaw, which is no longer in force' },
  { h: 'Goat Repeals Bylaw', b: 'Residents are again free in the matter of the rule that {law}, following an incident between the goat and a filing cabinet. {a}, the bylaw’s author, has been invited by {o} to take it up with the goat. {a} is preparing notes, on something it cannot digest.', g: 'the goat got into the filing cabinet and repealed {a}’s bylaw' },
]
const OTHERS: Bit[] = [
  { h: 'Swan and {a} Reach Understanding', b: '{a} and a swan met on the narrow path by the pond on Wednesday and neither gave way. After forty minutes the swan nodded. {a} is not sure what {a.they} {a.has} agreed to, but has stopped using the path.', g: '{a} came to an understanding with a swan', at: 'pond' },
  { h: 'Cat Found to Have Been Living Six Lives', b: 'A cat known to {a} as Colonel has been found to be living at five other houses under five other names. The households have met. {a} described the atmosphere as cordial, and the cat, which was also there, as brazen.', g: '{a}’s cat was found to have five other households', at: 'vet' },
  { h: 'Parrot Repeats Something', b: 'A parrot boarded with {a} for a week has gone home and said something. Its owner has not told us what, but has sent {a} a leaflet. {a} says that it must have picked it up from the wireless.', g: 'a parrot repeated something it had heard at {a}’s house', at: 'vet' },
  { h: 'Sheep Counted; Counter Asleep', b: 'An attempt by {a} to count the sheep at Hensley Farm has been abandoned for the fourth time. {a.They} {a.was} found in the grass at dusk. The best estimate is “eleven, and then a sort of river”.', g: '{a} fell asleep counting sheep', at: 'farm' },
  { h: 'Mole Hills Appear to Spell Something', b: 'Mole hills on {a}’s lawn are believed to spell out a word. {a} has been up a ladder and says that it begins with G. The mole is being given time to finish.', g: 'a mole began writing on {a}’s lawn' },
  { h: 'Dog Returns Stick to Tree', b: '{a} threw a stick for a dog on the common for an hour before following it, and found that it had been putting them back. The tree is nearly complete. {a} has started bringing it better sticks.', g: '{a} threw sticks for a dog that was reassembling a tree', at: 'farm' },
  { h: 'Tortoise Laps Resident', b: '{a} was overtaken by a tortoise in the high street on Saturday while talking. {a} had not noticed it set off. It has been suggested that the tortoise was not fast, but that the story was about a boiler.', g: '{a} was overtaken by a tortoise in the middle of a story about a boiler' },
]

export function gooseGoes(w: World, a?: Resident, cause?: TownEvent): TownEvent {
  const here = w.memo.get('goose')
  const x = w.pick('gooseBit', GOOSE, x => PLACES.findIndex(p => p.id === x.at) !== here)
  w.memo.set('goose', PLACES.findIndex(p => p.id === x.at))
  const who = a ?? w.someone(r => (w.isBusy(r) ? 0.2 : 1))
  return w.emit({ kind: 'goose', section: 'Nature', place: x.at, who: { a: who }, head: x.h, body: x.b, gist: x.g, cause, weight: 5 })
}

export const animals: Starter[] = [
  {
    name: 'goose', rest: 9, weight: () => 2,
    run: w => {
      const e = gooseGoes(w)
      const a = w.get(e.actors[0]!)
      if (w.rng.chance(0.3)) w.motions.push({ ...w.pick('gooseLaw', [{ law: 'the goose must be addressed politely', breach: 'being short with the goose' }, { law: 'the goose has right of way', breach: 'overtaking the goose' }, { law: 'nobody may claim to own the goose', breach: 'claiming to own the goose' }, { law: 'eye contact with the goose is at one’s own risk', breach: 'staring at the goose' }]), by: a.id, cause: e.id })
    },
  },
  {
    name: 'goat', rest: 13, weight: () => 1.6,
    run: w => {
      const o = w.get('josie')
      const law = w.laws.find(l => l.by !== o.id && w.day - l.day > 6)
      if (law && w.rng.chance(0.4)) {
        w.laws = w.laws.filter(l => l !== law)
        const a = w.get(law.by), x = w.pick('eaten', EATEN)
        const e = w.emit({ kind: 'goatLaw', section: 'Council', place: 'hall', who: { a, o }, vars: { law: law.text }, head: x.h, body: x.b, gist: x.g, cause: law.event, weight: 7 })
        return w.resent(a, o, e, 40)
      }
      const a = w.someone(() => 1, [o]), x = w.pick('goat', GOAT)
      const e = w.emit({ kind: 'goat', section: 'Nature', place: x.at ?? 'square', who: { a, o }, head: x.h, body: x.b, gist: x.g, weight: 5 })
      w.resent(a, o, e, 30)
    },
  },
  {
    name: 'creature', rest: 12, weight: () => 1.2,
    run: w => { const x = w.pick('creature', OTHERS); w.emit({ kind: 'creature', section: 'Nature', place: x.at ?? 'square', who: { a: w.someone() }, head: x.h, body: x.b, gist: x.g, weight: 4 }) },
  },
]
