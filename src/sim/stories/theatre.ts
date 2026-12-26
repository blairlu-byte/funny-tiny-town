import type { Starter, World } from '../world.ts'
import type { TownEvent } from '../types.ts'

/** {d} directs, {a} gets the part, {b} wanted it, {c} reviews. */
interface Play { title: string; cast: [string, string, string]; mid: [string, string, string]; night: [string, string, string] }
const PLAYS: Play[] = [
  { title: '“Hamlet”', cast: ['Hamlet to Be Played by {a}, Slowly', 'The Wickling Players are to put on “Hamlet”, with {a} as the prince. {b}, who had been learning the part since school, will be a portion of the wall. {d}, directing, said that the wall is in every scene.', '{a} was cast as Hamlet, and {b} as part of the wall'],
    mid: ['Prince of Denmark Asks What Skull Is For', 'Rehearsals for “Hamlet” were halted on Wednesday when {a} asked who the skull was. {d} told {a.them}. {a} had to go outside. {b}, as the wall, was heard to say the line correctly, and has been spoken to.', '{a} was upset to learn about the skull in “Hamlet”, and {b}, as a wall, said the line for {a.them}'],
    night: ['“Hamlet” Ends Happily After Actor Loses Place', '“Hamlet” opened last night and finished forty minutes early when {a} forgave everyone. {d} was seen with {d.their} head in the curtain. {b}, as the wall, came down in the second act, and got the only round of applause.', '{a}’s Hamlet forgave everyone, and {b}’s wall got the applause'] },
  { title: '“Romeo and Juliet”', cast: ['Balcony Built Before Play Chosen', 'The Playhouse has a balcony left over from something, and will therefore be doing “Romeo and Juliet”. {a} is to have the lead. {b} is to have the balcony, in the sense of holding it up. {d} described {b.them} as “the foundation of the piece”.', '{a} got the lead in “Romeo and Juliet” and {b} got to hold up the balcony'],
    mid: ['Balcony Scene Moved to Ground Floor', 'The balcony scene will now take place at floor level, after {b}, beneath it, sneezed. {a} was not hurt but has asked for {b.their} name and is standing further away from things. {d} has rewritten the line about light breaking.', '{b} sneezed beneath the balcony with {a} on it'],
    night: ['Lovers Survive', 'In last night’s “Romeo and Juliet” the poison was found to be squash, and {a}, on being told so by a child in the front row, got up. {b} brought {a.them} a chair. {d} has written to the author.', 'a child told {a} that the poison was squash, and {a.they} got up'] },
  { title: 'the murder mystery', cast: ['Thriller to Be Staged by People Who Know Ending', 'The Players are to do a famous murder mystery. {a} will be the detective. {b}, passed over for the role, has told eleven people who did it. {d} has asked the public to forget.', '{b} gave away the ending of the play after {a} was cast as the detective'],
    mid: ['Murderer Changed Following Leak', 'Because {b} has told the town who did it, {d} has made it somebody else. {a}, as the detective, has not been informed, and has been asked to arrest whoever looks most surprised.', '{d} changed the murderer because {b} had told everybody who it was'],
    night: ['Detective Arrests Member of Audience', '{a} brought last night’s mystery to a close by arresting {b}, in row C, who had looked surprised. {b} confessed. It took {d} some time to establish that this was not acting, and that it concerned a rake.', '{a}, playing a detective, arrested {b} in the audience, who confessed to something'] },
  { title: '“Peter Pan”', cast: ['Wires Hired; Play to Match', '{d} has obtained a set of flying wires and announced “Peter Pan”. {a} will fly. {b} will be on the other end of the rope. {b} had read for the part of Peter, and was told that this was, if anything, the more important job.', '{a} was cast as Peter Pan, with {b} on the other end of the rope'],
    mid: ['Flying Rehearsal Reaches Lighting', '{a} spent most of Tuesday among the lights, after {b} went to answer the telephone. {d} used the time to work on the ground scenes. {a} has asked if somebody else might hold the rope, and has been told that nobody else offered.', '{b} left {a} hanging among the stage lights to answer the telephone'],
    night: ['Peter Pan Flies Into Bank', 'The first night of “Peter Pan” was going well until the window scene. {a} left by the window. {b}, holding the rope, followed some moments later. {d} brought the curtain down, and both were fetched from the roof of the bank after the interval.', '{a} flew out of the Playhouse window with {b} on the end of the rope'] },
  { title: '“A Christmas Carol”', cast: ['Christmas Play Brought Forward to Avoid Christmas', '{d} is to stage “A Christmas Carol” well ahead of the season, “while people still want it”. {a} is to be Scrooge. {b}, who says that people have always told {b.them} {b.they} {b.is} perfect for Scrooge, will be a goose, and has met the real one.', '{b} wanted to be Scrooge, and was cast as the goose instead of {a}'],
    mid: ['Scrooge Unwilling to Change', '{a} has told {d} that {a.they} cannot see why Scrooge should give the money away. They have been over it eleven times. {b}, the goose, thinks that the character has a point up to page nine.', '{a} refused to let Scrooge change his ways'],
    night: ['Scrooge Keeps Goose', 'At last night’s “A Christmas Carol” Scrooge saw three ghosts and stayed as he was. {a} played it with real feeling. {b}, as the goose, was sent back to the shop for a refund, and was still there when {d} locked up.', '{a}’s Scrooge learned nothing, and returned {b} for a refund'] },
  { title: '“Untitled”', cast: ['Director Writes Own Play, Will Not Say What About', '{d} has written a play. It is called “Untitled” and has one character, a chair. {a} will play the chair. {b} has asked to be considered as a second chair, and been told that there is no second chair, and that this is the point.', '{a} was cast as a chair in a play, and {b} was told there was no second chair'],
    mid: ['Chair “Finding It Hard”', '{a}, who is to play a chair, has stopped sitting down, in order to understand it from the other side. {d} is delighted. {b} came to a rehearsal and sat on {a.them} by mistake, and has been accused of sabotage.', '{b} sat on {a}, who was rehearsing as a chair'],
    night: ['Critics Divided on Chair', '“Untitled” had its first and last performance on Friday. {a}, as the chair, did not move for two hours. At the end {b} stood up in the audience and was applauded, and {d} has said that this was in the script.', '{a} played a chair for two hours, and {b} was applauded for standing up'] },
]
const REVIEWS = [
  { h: 'Interval Praised', b: 'I have been asked to say something about {title}. {a} was on the stage throughout, and that is the first thing. {d} directed, or was at any rate present. The interval was well judged. I would have liked it to go on. {c}, for this newspaper.', g: '{c} reviewed {a}’s performance and liked the interval' },
  { h: 'Play Given Four Stars Out of However Many There Are', b: '{c} attended {title} for this newspaper, and gives it four stars, “out of however many there are”. {a} is described as “audible”, and {d}’s direction as “left”. {c} has moved to a different pew.', g: '{c} described {a}’s acting as “audible”' },
  { h: 'Critic Asked to Leave by Cast', b: '{c}, reviewing {title}, laughed in the wrong place, and then in all the others. {a} stopped and asked what was funny. {c} said “go on, do it again”. {d} has asked that {c.they} be sent next time to something with a net.', g: '{c} laughed all the way through {a}’s performance' },
]

function stage(w: World): void {
  const d = w.get('rosalind'), p = w.pick('play', PLAYS)
  const a = w.someone(r => w.like('vain', 'dramatic', 'romantic')(r), [d])
  const b = w.someone(r => w.like('dramatic', 'vain', 'competitive', 'proud')(r) + (r.id === 'odette' ? 6 : 0), [a, d])
  const base = { section: 'Arts' as const, place: 'theatre', vars: { title: p.title }, about: 'the Playhouse' }
  const act = (kind: string, x: [string, string, string], cause: TownEvent | undefined, weight: number, fame?: string) =>
    w.emit({ ...base, kind, who: { a, b, ...((x[1] + x[2]).includes('{d') ? { d } : {}) }, head: x[0], body: x[1], gist: x[2], cause, weight, fame })
  const e = act('casting', p.cast, undefined, 5)
  w.resent(b, a, e, 36); w.resent(b, d, e, 30)
  w.later('rehearsal', w.rng.int(5, 8), () => {
    const e2 = act('rehearsal', p.mid, e, 5)
    w.laterOn('opening', 'Friday', () => {
      const e3 = act('opening', p.night, e2, 8, 'the events at the Playhouse')
      w.later('review', 1, () => {
        const c = w.someone(r => (['felix', 'marjorie'].includes(r.id) ? 5 : w.has(r, 'honest', 'pedantic') ? 2 : 0), [a, b, d]), r = w.pick('review', REVIEWS)
        const e4 = w.emit({ ...base, kind: 'review', who: { c, a, d }, head: r.h, body: r.b, gist: r.g, cause: e3, weight: 5 })
        w.resent(a, c, e4, 40)
      })
    }, 4)
  })
}
export const theatre: Starter[] = [{ name: 'play', rest: 27, weight: w => (w.day < 5 ? 0 : 2), run: w => stage(w) }]
