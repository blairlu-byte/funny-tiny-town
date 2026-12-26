import type { Section, TownEvent } from '../types.ts'
import type { Starter, World } from '../world.ts'

/**
 * The council's own affairs: small matters that take over its meetings for a couple of months, and end.
 * {n} is the clerk. {a} and {b} are whoever feels strongly. One part is told every second Tuesday, and that night's bylaw goes in brief.
 */
interface Part { h: string; b: string; g: string; at?: string; s?: Section }
interface Business { id: string; what: string; end: 'friends' | 'sour'; parts: Part[] }
export const BUSINESS: Business[] = [
  {
    id: 'window', what: 'the window in the council chamber', end: 'friends',
    parts: [
      { h: 'Window to Be Open and Shut on Alternate Tuesdays', b: '{a} cannot think with the window of the council chamber shut, and {b} cannot hear with it open. The council spent two hours on this last night, and has ruled that Tuesdays will be Open and Shut by turns. Last night was Shut. {a} did not contribute after nine, and says that this proves it.', g: 'the council ruled that its window would be open and shut on alternate Tuesdays, to suit {a} and {b}' },
      { h: 'Council Remains in Previous Tuesday to Keep Window Shut', b: 'Last night should have been an Open Tuesday. {b} pointed out that the previous meeting had never been formally closed, and that it was therefore still the last one. {n} looked it up, and this was so. The window stayed shut. {a} has missed a birthday by it, and it was {a.their} own.', g: '{b} kept the window shut by proving that it was still the previous Tuesday' },
      { h: 'Last Tuesday Enters Fifth Week', b: 'The council is still sitting in a Tuesday that began four weeks ago. {n} has dated everything accordingly. The milk has been ordered for days that the council has not had. {a} moved that the meeting be closed, and was told by {b} that this could be taken at the next one.', g: '{a} failed to bring an end to a Tuesday that was in its fifth week' },
      { h: 'Window Opened at Last', b: 'The council closed its longest Tuesday at one minute past seven, {b} having gone out to see to a dog. {a} crossed the chamber and opened the window. It did not open. It has been painted shut since before anybody present was on the council. {b} came back in, sat down, and complained of the draught. {a} said that {a.they} felt much better for it.', g: '{a} found that the window was painted shut, and {b} complained of the draught' },
    ],
  },
  {
    id: 'derek', what: 'item seven', end: 'friends',
    parts: [
      { h: 'Item Seven Held Over Again', b: 'Item seven on the council’s agenda has been held over once more. It says “Derek”. It has been held over at every meeting since 2011, as nobody liked to ask. {a} asked. {n} said that he had always supposed that somebody else knew, and there was a long silence, in which it became clear that they did not.', g: '{a} asked what item seven was, and nobody knew' },
      { h: 'Council Votes to Do Right by Derek', b: 'The council has agreed to do right by Derek, whoever he is and whatever was done. {a}, who proposed it, said that he had waited long enough. The sum of £6 has been put aside. {b} asked if it could be £5, and was looked at.', g: '{a} persuaded the council to put aside £6 for Derek, and {b} was looked at' },
      { h: 'Derek Found', b: 'Derek has been traced to Upper Wickling by {a}, who went on the bus as far as there was one. He wrote to the council in 2011 to ask if somebody could move a skip. Nobody came, and he moved it himself. He told {a} that it had taken him an afternoon and that he had not thought about it since. He is thinking about it now.', g: '{a} found Derek, who had once asked the council to move a skip' },
      { h: 'Derek Addresses Council', b: 'Derek came to the council last night and was clapped in. {n} read out an apology, {a} gave him the £6, and {b} shook his hand for longer than he seemed to want. He was asked whether there was anything at all that the council could do for him. He said that there was a drain. It is to be item seven.', g: 'the council apologised to Derek, and made his drain item seven' },
    ],
  },
  {
    id: 'apologies', what: 'the apologies for absence', end: 'sour',
    parts: [
      { h: 'Apologies for Absence Better Than Meeting', b: '{a} could not be at the council last night and sent apologies. {n} read them out. They mentioned the lamps, the faces round the table, and how {a.they} would be thinking of everybody at about item four. At item four several people looked at the door. {b}, who was there, was not thanked for it.', g: '{a} sent the council such good apologies that {b}, who attended, felt overlooked' },
      { h: 'Apologies Read Twice, by Request', b: 'The council asked for {a}’s apologies to be read again last night before going on to the roof. They were about the sound of rain on the chamber, as {a.they} imagined it. {b}, who has not missed a meeting in nine years, asked for that to be noted. {n} noted it, and asked {b.them} to sit down, as {b.they} {b.was} in front of the lamp.', g: 'the council had {a}’s apologies read out twice, and {b} was asked to sit down' },
      { h: 'Meeting Attended Only by Apologies', b: 'Nobody came to the council last night. Everybody had stayed at home to write. {n} read out thirty-one apologies to an empty chamber, and finished at half past ten. {b}’s was the first that {b.they} {b.has} ever sent, and said “Cannot come”. {n} has recorded the best turnout for feeling that he can remember, and a quorum.', g: 'everybody stayed at home to write apologies to the council, including {b}, and {n} read them to nobody' },
      { h: 'Absent Member Comes; Is Not the Same', b: '{a} came to the council in person last night. {a.They} said that it was a bit cold, and asked where the biscuits were. People were polite about it. At nine {n} suggested that {a.they} might be happier in the corridor with a pencil, and a very good page about the biscuits came in under the door. {b} has been asked to fetch and carry.', g: '{a} attended the council and was asked to go out and write to it instead, with {b} to carry the pages' },
    ],
  },
  {
    id: 'opposites', what: 'the opposing votes', end: 'friends',
    parts: [
      { h: 'Resident Found to Have Voted Against {b} 212 Times', b: 'While looking for something else, {n} has found that {a} has voted the opposite way to {b} on all of the last 212 motions, including one to open a door. {a} said that it was chance. {b} moved that it was not chance. {a} voted against.', g: '{n} found that {a} had voted against {b} 212 times running' },
      { h: 'Voter Opposes Self in Order to Win', b: '{b} has started voting against what {b.they} would like, so that {a} will see to it that it passes. It worked for the hedges and for the lamp. Then {a} noticed that {b} had lost four times and was humming. {a.They} asked for ten minutes alone, to think about what {b} thought that {a.they} thought.', g: '{b} began voting against {b.their} own wishes so that {a} would carry them' },
      { h: 'Council Buys Second Gong', b: 'The council has bought a gong. {b} voted for it because {b.they} did not want it, and {a}, who had seen that coming, voted for it as well. Neither would be the first to change. Everybody else had kept out of it. The council already has a gong. {n} has been asked to find out whether it can be sent back, and by whom that should be opposed.', g: '{a} and {b} each voted for a gong that neither of them wanted, and the council bought it' },
      { h: 'Seat Empty; Neighbour Unable to Decide', b: '{b} was at home with a bad back last night, and {a} sat through six motions without raising a hand. {a.They} said that {a.they} had nothing to go on. At half past nine {a.they} went round to ask {b} what {b.they} thought about drains. The two of them disagreed until midnight, and {a} has gone back tonight to do the lamps.', g: '{a} could not vote without {b}, and went round to be disagreed with' },
    ],
  },
  {
    id: 'thanks', what: 'the vote of thanks', end: 'sour',
    parts: [
      { h: 'Council Thanks {a} for Moving Chair', b: 'A vote of thanks to {a} was carried last night for moving a chair out of the way of the door. {b}, who has moved that chair every week for six years, sat very still. {n} asked if there was any other business. {b} said that evidently there was not.', g: 'the council thanked {a} for moving a chair that {b} had been moving for six years' },
      { h: 'Omission Put Right; Omission Found in That', b: 'The council has thanked {b} for the chair. It then thanked the person who had pointed out that it had not, and the person who had seconded it. Someone who had only nodded was felt to have been left out. {a} got up to say that {a.they} would gladly give {a.their} thanks back, and was thanked for that.', g: 'the council thanked {b}, and {a} was thanked for offering to give back {a.their} own thanks' },
      { h: 'Council Kept Out of Chamber by Chair', b: 'The council could not get into its chamber last night, as the chair was in front of the door. {b}, who has moved it every week for six years, said that {b.they} had now been thanked for that, and had taken it to mean that {b.they} could stop. {a} did not like to touch it, in case {a.they} looked as if {a.they} wanted thanking again. {n} held the meeting in the corridor. It was short, and nobody was thanked.', g: 'the council met in the corridor, as {b} had been thanked for moving a chair and had stopped' },
      { h: 'All Thanks Withdrawn, Equally', b: 'By a unanimous vote, taken in the corridor, the council has withdrawn every word of thanks given since it began. Nobody has been thanked for anything, and it was agreed that this was fair. {a} then went and stood beside the chair, and waited for {b}. {b} moved it. {a} did not say a word, and {b} has complained.', g: 'the council took back all of its thanks, and {a} let {b} move the chair without a word' },
    ],
  },
]

function sit(w: World, x: Business): void {
  const n = w.get('nigel')
  const a = w.someone(r => (r.id === w.mayor ? 0 : w.like('pedantic', 'stubborn', 'dramatic')(r)), [n])
  const b = w.someone(r => (r.id === w.mayor || r.partner === a.id ? 0 : w.like('petty', 'proud', 'stubborn')(r)), [n, a])
  const next = (i: number, cause?: TownEvent) => w.laterOn('business', 'Tuesday', () => {
    const p = x.parts[i]!, people = { a, b, n }
    const who = Object.fromEntries(Object.entries(people).filter(([k]) => new RegExp(`\\{${k}[.}]`).test(p.h + p.b + p.g)))
    const e = w.emit({ kind: 'business', section: 'Council', place: 'hall', who, head: p.h, body: p.b, gist: p.g, cause, weight: 7, about: x.what, fame: x.what })
    w.memo.set('business', w.day)
    if (x.parts[i + 1]) return next(i + 1, e)
    if (x.end === 'friends') w.forgive(a, b)
    else w.resent(b, a, e, 36)
  }, i ? 8 : 1, 18)
  next(0)
}

export const business: Starter[] = [{
  name: 'business', rest: 58, weight: w => (w.day < 9 ? 0 : 6),
  run: w => {
    const ready = BUSINESS.filter(x => w.day - (w.memo.get('business:' + x.id) ?? -999) > 360)
    if (!ready.length) return
    const x = w.pick('business', BUSINESS, x => ready.includes(x))
    w.memo.set('business:' + x.id, w.day)
    sit(w, x)
  },
}]
