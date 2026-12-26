import type { Law } from '../types.ts'
import type { Starter, World } from '../world.ts'

const PASSED = [
  { h: 'Council Rules {law}', b: 'The council has voted by {x} to {y} {that}. The motion was brought by {a}. {c} asked who would enforce it and the room looked at Constable Bright, who was looking at a moth.' },
  { h: 'New Bylaw Passed After Short Nap', b: 'A bylaw requiring {that} was carried by {x} to {y} last night. {a}, who proposed it, thanked the council. {c} voted in favour by falling forward.' },
  { h: 'Motion Carried; So Was {c.last}', b: 'It is now the law {that}. {a} spoke for the motion and {c} spoke against it for so long that {c.they} {c.was} moved to the corridor, chair included. The vote was {x} to {y}.' },
  { h: 'Council Acts at Last', b: '“We have to be seen to do something,” the mayor told the council, which then agreed by {x} to {y} {that}. {a} had asked for a stronger wording. {c} had asked for a window to be opened, and that motion failed.' },
  { h: 'Bylaw Adopted by {x} to {y}', b: 'The council has resolved {that}. {a}, who brought the motion, said it would bring certainty. {c} asked about existing cases and was told that those people know who they are.' },
]
const FAILED = [
  { h: 'Motion Falls to Personal Vote', b: 'A proposal {that} was defeated by {y} to {x}. {c} led the opposition, telling the meeting that {c.they} had no view on the motion but did have one on {a}, who proposed it.', g: 'the council rejected a motion from {a} because {c} does not care for {a.them}' },
  { h: 'Council Declines to Act, Unanimously', b: 'The council has decided against ruling {that}. {a} had prepared slides. {c} moved that the slides be thanked and the projector returned to its owner.', g: 'the council turned down {a}’s motion but thanked {a.their} slides' },
  { h: 'Proposal Lost, Then Mislaid', b: 'A motion by {a} {that} was lost by one vote, and then lost altogether when {c} took the paper home round some chips. The clerk has asked for it back in any condition.', g: '{a}’s motion was defeated, and {c} took it home around some chips' },
]
const BREACH = [
  { h: '{b.role} Cautioned Under New Bylaw', b: '{b} has been cautioned for {breach}. {k} read out the bylaw in full, and then helped {b.them} to do it properly. The fine is 50p, which {b} is contesting on principle and in instalments.', g: '{b} was fined 50p for {breach}' },
  { h: 'First Arrest Under Bylaw; Cell Occupied', b: '{b} was arrested today for {breach}. {b.They} could not be locked up, as the cell is being used for the constable’s bicycle. {b} was asked to imagine it, and served forty minutes.', g: '{b} was arrested for {breach} and asked to imagine the cell' },
  { h: 'Bylaw Catches Own Author', b: '{a}, who proposed the bylaw against it, has been reported for {breach}. {a.They} said that the rule had been meant for other people. {b} made the report, and brought a chair to watch.', g: '{b} reported {a} for {breach}, under {a}’s own bylaw' },
  { h: 'Resident Hands Self In', b: '{b} has presented {b.themself} at the constabulary and confessed to {breach} on nine occasions, eight of them before it was illegal. {k} has thanked {b.them} for {b.their} honesty and asked {b.them} to stop crying on the form.', g: '{b} confessed to {breach} on nine occasions' },
]
const REPEAL = [
  { h: 'Bylaw Repealed; Nobody Told Constable', b: 'It is once again legal to do as one likes in the matter of “{law}”, after a campaign by {b}. {a}, who proposed the bylaw, left the chamber by the wrong door and waited in the cupboard until the building was empty.', g: '{b} had {a}’s bylaw repealed' },
  { h: 'Bylaw Struck Down by {b}', b: 'The bylaw stating {that} has been repealed. {b}, who had fallen foul of it, called this a victory for ordinary people. {a} called it a victory for {b}, in the tone of a different sentence.', g: 'the bylaw brought in by {a} was struck down by {b}' },
]

function violate(w: World, law: Law): void {
  if (!w.laws.includes(law)) return
  const a = w.get(law.by), k = w.get('ivor')
  const b = w.someone(r => (w.grudge(a, r) ? 5 : 1), [a, k])
  const t = w.pick('breach', BREACH)
  law.breaches++
  const own = t === BREACH[2]
  const e = w.emit({ kind: 'breach', section: 'Constabulary', place: 'police', who: { b, ...(own ? { a } : {}), ...(t.b.includes('{k') ? { k } : {}) }, vars: { breach: law.breach }, head: t.h, body: t.b, gist: t.g, cause: law.event, weight: 4 })
  if (own) w.resent(a, b, e, 36)
  else w.resent(b, a, e, 30)
  if (law.breaches >= 2) {
    w.laterOn('repeal', 'Tuesday', () => {
      if (!w.laws.includes(law)) return
      w.laws = w.laws.filter(l => l !== law)
      const r = w.pick('repeal', REPEAL)
      const e2 = w.emit({ kind: 'repeal', section: 'Council', place: 'hall', who: { b, a }, vars: { law: law.text, that: `that ${law.text}` }, head: r.h, body: r.b, gist: r.g, cause: [e, w.event(law.event)], weight: 5 })
      w.resent(a, b, e2, 34)
    }, 2, 19)
  } else w.later('breach', w.rng.int(8, 20), () => violate(w, law))
}

/** Tuesday evenings. Grievances raised by other storylines are decided here, largely on personal grounds. */
export function councilMeets(w: World): void {
  const m = w.motions.shift()
  if (!m) return
  const a = w.get(m.by)
  const voters = w.residents.filter(r => r !== a && w.rng.chance(0.4))
  const score = (r: (typeof voters)[number]) => w.feeling(r, a) + w.rng.int(-22, 40)
  const yes = voters.filter(r => score(r) >= 0).length
  const no = voters.length - yes
  const vars = { that: `that ${m.law}`, law: m.law, x: yes, y: no }
  const enemy = w.someone(r => Math.max(0.5, 20 - w.feeling(r, a)), [a, w.get('ivor')])
  if (yes > no) {
    const t = w.pick('passed', PASSED, p => p !== PASSED[0] || m.law.length < 48)
    const e = w.emit({ kind: 'law', section: 'Council', place: 'hall', who: { a, c: enemy }, vars, head: t.h, body: t.b, gist: `the council ruled, at {a}’s request, ${vars.that}`, cause: m.cause, weight: 5 })
    const law: Law = { id: e.id, text: m.law, breach: m.breach, event: e.id, by: a.id, breaches: 0, day: w.day }
    w.laws.push(law)
    w.later('breach', w.rng.int(3, 9), () => violate(w, law))
  } else {
    const t = w.pick('failed', FAILED)
    const e = w.emit({ kind: 'motionFailed', section: 'Council', place: 'hall', who: { a, c: enemy }, vars, head: t.h, body: t.b, gist: t.g, cause: m.cause, weight: 4 })
    w.resent(a, enemy, e, 36)
  }
}

export const council: Starter[] = []
