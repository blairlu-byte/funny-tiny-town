import type { Resident, TownEvent } from '../types.ts'
import type { World } from '../world.ts'

const FILED = [
  { h: '{a} Takes {b} to Court', b: '{a} is suing {b} for £400 and “a look on {b.their} face”. {s} will act for {a}. {b} will represent {b.themself}, and says that {b.they} {b.has} already begun disagreeing with {b.their} client.', g: '{a} sued {b} for £400 and a look on {b.their} face' },
  { h: 'Papers Served in Queue', b: '{a} has begun proceedings against {b}. The papers were served by {s} in the queue at the post office, where {b} thought they were a form and filled them in. {b.They} {b.has} accidentally agreed to be the plaintiff.', g: '{a} brought a case against {b}, who filled in the papers wrongly' },
  { h: 'Writ Issued Over Conduct', b: '{a} has instructed {s} to bring an action against {b} for “conduct, generally”. The claim runs to sixty pages, with a pull-out map. {b} has said that {b.they} will be contesting pages four to sixty.', g: '{a} sued {b} for “conduct, generally”' },
  { h: 'Lawsuit Cites Tone', b: '{a} has gone to law over the tone used by {b} on several dates. {s} intends to play the tone in court. {b} says that is just how {b.their} voice goes, and said it in that tone.', g: '{a} took {b} to court over a tone of voice' },
  { h: 'Class Action Has One Member', b: '{a} has launched a class action against {b} on behalf of “everyone who has had enough”. It has so far been joined by {a}. {s} is confident of a quorum if {a.they} can keep coming to the meetings.', g: '{a} launched a class action against {b}, and was the only member' },
  { h: 'Injunction Would Keep {b} Seven Feet Away', b: '{a} is seeking an injunction to keep {b} seven feet away at all times. The high street is six feet wide. {s} has suggested that they take turns existing, and a timetable is being drawn up.', g: '{a} sought an injunction to keep {b} seven feet away in a six-foot street' },
]
const VERDICTS = [
  { h: 'Both Parties Lose Case', b: 'The case of {a} against {b} has concluded with both sides losing. {j}, who was sitting as magistrate because it was {j.their} turn, said that {j.they} had listened carefully and would like the afternoon back. Costs were awarded to the caretaker.', g: '{a} and {b} both lost the same court case' },
  { h: '{b} Ordered to Be Nicer', b: 'Magistrate {j.full} has ordered {b} to be nicer to {a} for a period of six weeks, to be served consecutively. {b} asked what would happen if {b.they} {b.was} not. The court had not thought of that, and adjourned for soup.', g: 'the court ordered {b} to be nicer to {a} for six weeks' },
  { h: 'Court Finds for {b}, Then for Coat', b: 'Judgment has been given for {b} in the action brought by {a}. {j}, presiding, then spent some time finding {j.their} coat. {s} has announced an appeal, and asked everybody to stay where they were.', g: 'the court found for {b} against {a}' },
  { h: 'Key Witness Was Hatstand', b: 'The action by {a} against {b} collapsed after it emerged that the key witness, whose silence had been thought damning, was a hatstand. {s} said that it had been dark in the room. {j} has ordered the hatstand to be released.', g: '{a}’s case against {b} collapsed when the key witness proved to be a hatstand' },
  { h: 'Damages Awarded in Eggs', b: '{a} has been awarded damages of thirty eggs against {b}. {j}, sitting as magistrate, said that money would only have started something. {b} delivered the eggs in person, from a distance.', g: '{b} was ordered to pay {a} thirty eggs, and threw them' },
  { h: 'Judge Recuses Self Midway Through Sentence', b: '{j} withdrew from the case of {a} against {b} in the middle of a sentence, on remembering that {j.they} did not like either of them. The sentence began “It is perfectly clear that”. Lawyers are studying it.', g: 'the magistrate, {j}, walked out of {a} against {b} in the middle of a sentence' },
  { h: 'Jury Finds for Lunch', b: 'The jury in {a} against {b} has returned a verdict of “lunch”. {j}, presiding, asked if that was final, and was told that there would also be pudding. The parties were left alone in the courtroom and played cards.', g: 'the jury in {a} against {b} returned a verdict of “lunch”' },
  { h: 'Witness Tells Whole Truth; Court Asks for Less', b: '{b} has been cleared of all claims by {a}, after a witness told the whole truth for three hours, most of it about somebody called Pauline. {j} has struck Pauline from the record and asked after her privately.', g: '{b} was cleared after a witness spoke for three hours about Pauline' },
  { h: 'Both Sides Ordered to Swap Houses', b: '{j} has ordered {a} and {b} to swap houses for a weekend “and see how they like it”. They liked it. Each has asked to stay, and the matter returns to court with everybody arguing the other way round.', g: 'the court made {a} and {b} swap houses, and both preferred it' },
  { h: 'Evidence Eaten Before Judgment', b: 'Judgment in {a} against {b} could not be given because the evidence, a flan, had been eaten overnight. {j}, who was presiding, had crumbs on {j.their} robe, and found that there was no case to answer and no more flan.', g: 'the evidence in {a} against {b} was a flan, and {j} ate it' },
]

export function goToCourt(w: World, a: Resident, b: Resident, cause: TownEvent): void {
  const s = w.get('philippa')
  if (a === s || b === s) return
  const f = w.pick('filed', FILED)
  const e = w.emit({ kind: 'lawsuit', section: 'Courts', place: 'hall', who: { a, b, s }, head: f.h, body: f.b, gist: f.g, cause, weight: 6 })
  w.book(10, a, b)
  w.laterOn('court', 'Thursday', () => {
    const j = w.someone(() => 1, [a, b, s])
    const v = w.pick('verdict', VERDICTS)
    const e2 = w.emit({ kind: 'verdict', section: 'Courts', place: 'hall', who: { a, b, j, s: v.b.includes('{s') ? s : undefined }, head: v.h, body: v.b, gist: v.g, cause: e, weight: 7, fame: 'the court case' })
    if (w.rng.chance(0.5)) { w.forgive(a, b); w.resent(a, s, e2, 30); w.resent(b, s, e2, 15) }
    else { w.resent(a, j, e2, 36); w.resent(b, a, e2, 15) }
  }, 2)
}
