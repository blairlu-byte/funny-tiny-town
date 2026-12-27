import type { Law } from '../types.ts'
import type { World } from '../world.ts'

const PASSED = [
  { h: 'Council Rules {law}', b: 'The council has voted by {x} to {y} {that}. The motion was brought by {a}. {c} asked who would enforce it and the room looked at Constable Bright, who was looking at a moth.' },
  { h: 'Motion Carried; So Was {c.last}', b: 'It is now the law {that}. {a} spoke for the motion and {c} spoke against it for so long that {c.they} {c.was} moved to the corridor, chair included. The vote was {x} to {y}.' },
  { h: 'Council Votes in Dark After Dispute Over Switch', b: 'It has been resolved {that}. The vote, {x} to {y}, was taken in the dark, as {c} would not say where the switch was until {a}’s motion had been withdrawn. It was not withdrawn, and {c} went home with the bulb.' },
  { h: 'Ruling Follows Longest Debate Since Bins', b: 'After three hours the council has ruled {that}. {a} brought the motion. {c} spoke against it, then for it, then about a holiday. The final count was {x} to {y}, with one asleep in each direction.' },
  { h: 'Motion Passed Because of Food Afterwards', b: 'The council agreed by {x} to {y} {that}, within moments of learning that there were sausage rolls. {a}, the proposer, is thought to have arranged them. {c} has called for an inquiry, and for the plate to be passed back.' },
  { h: 'Mayor Uses Gavel on Matter of Principle', b: 'The council has laid down {that}. {a}’s motion was carried by {x} to {y} when the mayor struck the table and {c}’s hand went up in pain. A recount has been refused, as has a plaster.' },
  { h: 'Rule Adopted, With Drawing', b: 'It will henceforth be the case {that}. {a} illustrated the motion with a drawing, which was passed by {x} to {y}. {c} says that {c.they} {c.was} voting on the drawing.' },
  { h: 'Town Makes Law Out of Politeness', b: 'The council has decided by {x} to {y} {that}, chiefly because {a} had come out in the rain to propose it. {c} said that this was how it had ended up with the last nine bylaws, and a harp.' },
  { h: 'Vote Carried by Person Looking for Coat', b: 'The council was tied last night on whether to rule {that} until {c}, who had come back for a coat, was counted. It passed by {x} to {y}. {a}, who proposed it, has offered to buy {c.them} another coat.' },
  { h: 'Chamber Agrees to Anything After Ten O’Clock', b: 'At eleven minutes past ten the council agreed {that}. {a} had been waiting since seven with the motion. {c} said that by then {c.they} would have voted for the return of the Vikings. The count was {x} to {y}.' },
  { h: 'New Regulation Read Out to Applause From One', b: 'The rule {that} is now in force. It was read out by the clerk, and {a}, whose idea it was, clapped. The vote had been {x} to {y}. {c} has asked how long it is for, and been told that nobody has ever thought to put an end on one.' },
  { h: 'Councillors Swayed by Model Made of Matchsticks', b: 'The council has ruled by {x} to {y} {that}, after {a} brought in a model of the problem made from matchsticks. {c} leaned on it. It is now a model of a different problem, and that is expected to come up next month.' },
  { h: 'Rule Approved on Understanding It Is Not About Anyone', b: 'It was agreed by {x} to {y} {that}. {a}, proposing, said that it was not aimed at anybody. The whole room then turned to look at {c}, who has asked for that to be minuted.' },
]
/** For when {c} has a reason: {quarrel} is what {c} has against {a}. */
const SPITE = [
  { h: 'Objector Agrees With Every Word, Votes Against', b: 'It is now the law {that}. {a} proposed it. {c} told the council that it was an excellent idea, that it was overdue, and that {c.they} would be voting against it, as {quarrel}. It passed by {x} to {y}. {c} has asked for {c.their} support to be recorded, but not anywhere that {a} would see.' },
  { h: 'Amendment Would Have Covered {a} Only', b: 'The council has ruled by {x} to {y} {that}. {c} had put forward an amendment, under which it would apply only to {a}, who was the one proposing it. Asked for {c.their} reasons, {c} said that {quarrel}, and that {c.they} had brought a copy. The amendment got two votes. Nobody has said whose the other one was.' },
  { h: 'Speaker Uses Five Minutes on Other Matter', b: '{c} was given five minutes to speak against a motion by {a}, and used them to go over how {quarrel}. The council found this very interesting, and asked questions. The motion itself went through by {x} to {y} while people were putting on their coats, and it is now the law {that}.' },
  { h: 'Point of Order Turns Out to Be Personal', b: 'The council was about to vote when {c} rose on a point of order. It was that {quarrel}. The clerk could find nothing about it in the standing orders, and wrote it in. {a}’s motion was then carried by {x} to {y}, and it is the rule {that}.' },
]
const FAILED = [
  { h: 'Motion Falls to Personal Vote', b: 'A proposal {that} was defeated by {y} to {x}. {c} led the opposition, telling the meeting that {c.they} had no view on the motion but did have one on {a}, who proposed it.', g: 'the council rejected a motion from {a} because {c} does not care for {a.them}' },
  { h: 'Council Declines to Act, Unanimously', b: 'The council has decided against ruling {that}. {a} had prepared slides. {c} moved that the slides be thanked and the projector returned to its owner.', g: 'the council turned down {a}’s motion but thanked {a.their} slides' },
  { h: 'Proposal Lost, Then Mislaid', b: 'A motion by {a} {that} was lost by one vote, and then lost altogether when {c} took the paper home round some chips. The clerk has asked for it back in any condition.', g: '{a}’s motion was defeated, and {c} took it home around some chips' },
  { h: 'Council Tied Until Somebody Sneezes', b: 'A motion from {a} {that} was heading for a draw when {c} sneezed, and this was taken as a no. The final figure was {y} against and {x} for. {a} has asked for pepper to be banned from the chamber.', g: '{c} defeated {a}’s motion by sneezing' },
  { h: 'Proposer Votes Against Self by Accident', b: 'The council has thrown out a proposal {that}, by {y} to {x}. {a}, who proposed it, raised a hand at the wrong moment to ask what was happening. {c} advised {a.them} to leave it there, for dignity.', g: '{a} accidentally voted down {a.their} own motion' },
]
const BREACH = [
  { h: '{b.role} Cautioned Under New Bylaw', b: '{b} has been cautioned for {breach}. {k} read out the bylaw in full, and then helped {b.them} to do it properly. The fine is 50p, which {b} is contesting on principle and in instalments.', g: '{b} was fined 50p for {breach}' },
  { h: 'First Arrest Under Bylaw; Cell Occupied', b: '{b} was arrested today for {breach}. {b.They} could not be locked up, as the cell is being used for the constable’s bicycle. {b} was asked to imagine it, and served forty minutes.', g: '{b} was arrested for {breach} and asked to imagine the cell' },
  { h: 'Bylaw Catches Own Author', b: '{a}, who proposed the bylaw against it, has been reported for {breach}. {a.They} said that the rule had been meant for other people. {b} made the report, and brought a chair to watch.', g: '{b} reported {a} for {breach}, under {a}’s own bylaw' },
  { h: 'Resident Hands Self In', b: '{b} has presented {b.themself} at the constabulary and confessed to {breach} on nine occasions, eight of them before it was illegal. {k} has thanked {b.them} for {b.their} honesty and asked {b.them} to stop crying on the form.', g: '{b} confessed to {breach} on nine occasions' },
  { h: 'Sting Operation Catches {b}', b: 'A three-day operation by {k}, conducted from inside a pillar box, has ended with {b} being caught {breach}. {b} was let off with a warning. {k} is to be let out on Monday, when the postman comes.', g: '{k} caught {b} {breach} after three days inside a pillar box' },
  { h: 'Accused Denies Everything, Including Name', b: 'Charged with {breach}, {b} told {k} that {b.they} {b.was} somebody else, and gave a very full account of who. The other person turned out to be wanted for a library book. {b} has now confessed to the first thing.', g: '{b} denied {breach} by pretending to be somebody wanted for a library book' },
  { h: 'Offence Committed in Front of Sign Forbidding It', b: '{b} was seen {breach} directly beneath the notice about it. {b.They} told {k} that {b.they} had been trying to read the notice, and that it could be clearer. It is to be moved to where people do not do it.', g: '{b} was caught {breach} underneath the sign forbidding it' },
  { h: 'Offender Asks for Season Ticket', b: '{b}, fined for {breach}, has asked whether there is a price for the year. {k} has gone away to find out. The council is said to be tempted, as it would cover the roof.', g: '{b} asked to pay for a year of {breach} in advance' },
  { h: 'Fine Paid in Marmalade', b: '{b} has settled a fine for {breach} with two jars of marmalade, one of which {k} has entered into evidence and one of which {k.they} {k.has} not. The bylaw does not say anything about marmalade. An amendment is expected.', g: '{b} paid a fine for {breach} in marmalade' },
  { h: 'Constable Arrests Self, Then {b}', b: '{k} was demonstrating {breach} to {b}, to show what is not allowed, and had to arrest {k.themself}. {b} laughed, and copied it, and they walked to the station together. Each has given evidence against the other.', g: '{k} and {b} were both arrested for {breach} during a demonstration' },
  { h: 'Reported by Own Reflection', b: '{b} has been charged with {breach} after telephoning {k} to report a person doing it in the window of the bank. {b.They} gave a very good description. It was {b.their} own.', g: '{b} reported {b.themself} for {breach} after seeing a reflection' },
  { h: 'Resident Requests Forty Similar Offences Be Considered', b: 'On being cautioned for {breach}, {b} asked {k} to take forty other offences into account, and read them out. Most were remarks. {k} has run out of the pink form and is using the back of a calendar.', g: '{b} was cautioned for {breach} and confessed to forty remarks' },
  { h: 'Constable Gives Chase at Walking Pace', b: '{k} pursued {b} through the town for an hour today on suspicion of {breach}. Neither ran, as there is a notice about it. {b} stopped to buy a paper, and {k} waited outside so as not to spoil it.', g: '{k} pursued {b} at walking pace for {breach}' },
]
/**
 * What somebody did in order to keep to a particular bylaw, by the offence it creates. Runs in place of the first ordinary breach.
 * {a} proposed the law, {b} is trying to obey it, and {k} is the constable.
 */
export const OBEYED: Record<string, { h: string; b: string; g: string; at?: string }> = {
  'turning without indicating': { h: 'Pedestrian Unable to Cancel Indication', b: '{b} put out {b.their} left arm on Monday to turn into Mill Lane, met somebody {b.they} knew, and did not turn. {b.They} {b.has} felt ever since that {b.they} {b.was} still indicating. {b.They} went back on Thursday, by {b.themself}, and turned.', g: '{b} went back after three days to make a turn that {b.they} had indicated' },
  'slouching in a queue': { h: 'Queue of One Found to Be Straight', at: 'post', b: '{k} has inspected the queue at the post office, which was {b}. It was straight. It was not in good heart. {b} was sent to the back, and stood there until {b.they} felt that {b.they} could do better.', g: '{b} was a queue of one, and was sent to the back of it' },
  'anonymous praise': { h: 'Compliment Returned for Signature', b: '{b} told {a} on Tuesday that it was a nice coat, and was handed a pen. {b} read the compliment through, and asked for “nice” to be changed to “warm” before signing. {a} would not initial the change. The coat has gone back to being a coat.', g: '{b} would not sign a compliment to {a} without changing “nice” to “warm”' },
  'panicking on the right': { h: 'Wasp in Bank Handled According to Bylaw', at: 'bank', b: 'A wasp got into the bank on Friday. Eleven customers panicked in an orderly way and to the left, as is now the law. The wasp was on the left. {b}, who had stayed by the door eating a pear, has been fined for being on the right. {a} was stung, and has said that the principle is sound.', g: 'eleven people panicked to the left, where the wasp was, and {b} was fined for not joining them' },
  'lying down in public': { h: 'Resident Slips, Does Not Quite Land', at: 'bakery', b: '{b} slipped outside the bakery on Wednesday and stayed propped on one elbow for twenty minutes, so as not to be lying down. {a}, whose rule it is, stopped to say that this was just the kind of thing that {a.they} had been hoping for. {a.They} held {b.their} hat, and went for a cushion for the elbow.', g: '{b} slipped over and stayed on one elbow for twenty minutes, to keep to {a}’s bylaw' },
  'prolonged affection': { h: 'Embrace Reached Five Seconds; One Party Blamed', b: '{b} ran into {a} on Saturday after some time apart, and there was an embrace. {a} counted aloud. At four {a.they} let go, as the law requires, and {b} did not. {k} has put down the fifth second as {b}’s. {b} said that it had been the best of the five.', g: '{b} was still holding {a} in the fifth second, which is against {a}’s bylaw' },
  'grading a neighbour': { h: 'Neighbour Scratches Nose With Six Fingers', b: 'Asked what {b.they} thought of {a}, {b} said that {b.they} {b.was} not allowed to say, and scratched {b.their} nose with both hands. {a} counted six fingers. {b} says that it was five and a thumb, and that people may think what they like about the thumb. {a} has thought about little else.', g: '{b} was accused of giving {a} six out of ten by scratching {b.their} nose' },
  'meaning the opposite': { h: '“Lovely to See You” Upheld', b: '{b} told {a} on Sunday that it was lovely to see {a.them}, and was held to it. Under the bylaw {b.they} had to stay until it had stopped being lovely, and then to say so. Neither of them wished to be the one to bring it up. {b} was given breakfast.', g: '{b} said that it was lovely to see {a}, and had to stay until breakfast' },
  'asking how somebody is': { h: 'Notice Given of Intention to Ask', b: '{b} served notice on {a} on Monday that {b.they} would be asking how {a.they} {a.was}, on Thursday at two. {a} cleared the afternoon and made some notes. On Thursday {b} had a cold and sent a card instead. {a} has been stopping people to tell them that {a.they} had been going to say “fine”.', g: '{b} gave notice that {b.they} would ask how {a} was, and then did not come' },
  'excessive disappointment': { h: 'Disappointment Over Bun Traced to 1979', at: 'bakery', b: '{b} was cautioned on Tuesday for disappointment out of all proportion to a bun. {k} sat down with {b.them} and went into it, and most of it turned out to belong to a school play. The caution has been reduced. {k} went back in for a bun. It was the wrong kind again, and {b} said that it was lovely.', g: '{b} was cautioned for being too disappointed by a bun, and {k} bought {b.them} the wrong one' },
  'protesting in general': { h: 'Constable Helps Protester Choose Subject', b: '{b} was found in the square on Saturday with a placard that had nothing on it, which is now an offence. {k} got out a list. They ruled out the price of fish and the French, and settled on drains. {b} has since read a good deal about drains. {k} went by on Monday to see how it was going, and is now holding the other end.', g: '{k} helped {b} to choose something to protest about, and then joined in' },
  'finding one’s own umbrella': { h: 'Owner Not Permitted to Find Umbrella', at: 'tearoom', b: '{b} saw {b.their} own umbrella in the stand at the tea room on Monday, and may not by law be the one to find it. {b.They} asked {a}, who was at the next table. {a} said that {a.they} had no idea what it looked like. {b} described it. {a} has found a different one, and {b} went home in the rain with it.', g: '{b} was not allowed to find {b.their} own umbrella, and {a} found the wrong one' },
  'being quiet after hours': { h: 'Household Woken for Being Asleep', b: '{k} called on {b} at five past eleven on Tuesday night, as the house was quiet. {b} came down and said that {b.they} had been asleep. This was found to be enough noise. {k} has called every night since, at about the same time, and {b} has started leaving a biscuit out.', g: '{k} woke {b} every night so that the house would not be silent' },
  'tasting at length': { h: 'Soup Tasted Nineteen Times, Within Law', at: 'pub', b: '{b} had nineteen tastes of the soup at the Reasonable Swan on Friday, none of them more than a mouthful, and left without ordering. It was all quite legal. Asked on the way out how it had been, {b} said that you could not really tell from that.', g: '{b} had nineteen legal tastes of the soup and ordered nothing' },
  'lending a thing that was borrowed': { h: 'Salt Has to Be Returned Between Each Person', at: 'church', b: 'At the church supper on Friday {a} passed {b} the salt. The next person asked for it. {b} pointed out that it was not {b.theirs} to pass, under a rule of {a}’s, and gave it back to {a}, who sent it out again. It went round a table of fourteen in this way. The potatoes were cold by the sixth, and {a} was not able to eat at all.', g: '{b} would not pass on the salt, as {a}’s bylaw does not allow borrowed things to be lent' },
  'overtaking the goose': { h: 'Fourteen Late for Work Behind Goose', b: 'The goose set off along the high street at ten to nine on Monday, and by law nobody may overtake it. {b} was directly behind it, and was two hours late. It stopped twice to think. {a}, who had proposed the bylaw, was at the back, and could be heard asking what the hold-up was.', g: '{b} and thirteen others were late for work because nobody may overtake the goose' },
  'remarking on the weather': { h: 'Resident Struck by Hail Declines to Say', b: '{b} came into the tea room on Thursday with a lump on {b.their} head, and would not say what had done it. {k} asked whether it had been a person. {b} said that {b.they} {b.was} not qualified to comment. {b.They} had brought one of them in a handkerchief, but it had gone.', g: '{b} was hit by hail and, because of a bylaw, would not say so', at: 'tearoom' },
  'writing a shopping list without amounts': { h: 'Shopping List Says “One Husband’s Worth”', at: 'oddys', b: '{b} was stopped outside Oddy’s Stores with a list that said “potatoes”. The law now requires an amount. {b} could only say that it was the usual amount. {k} went home with {b.them} to see what that was, and has written it into the constabulary’s book, where it is called a {b.last}. It is about nine.', g: '{k} went home with {b} to find out how many potatoes were the usual amount' },
}
const REPEAL = [
  { h: 'Bylaw Repealed; Nobody Told Constable', b: 'It is once again legal to do as one likes in the matter of “{law}”, after a campaign by {b}. {a}, who proposed the bylaw, left the chamber by the wrong door and waited in the cupboard until the building was empty.', g: '{b} had {a}’s bylaw repealed' },
  { h: 'Bylaw Struck Down by {b}', b: 'The bylaw stating {that} has been repealed. {b}, who had fallen foul of it, called this a victory for ordinary people. {a} called it a victory for {b}, in the tone of a different sentence.', g: 'the bylaw brought in by {a} was struck down by {b}' },
  { h: 'Rule Withdrawn After Being Read Aloud', b: 'The council has scrapped the rule {that}, after {b} stood up and read it out slowly in an ordinary voice. Nobody would then admit to having voted for it. {a} was observed looking at the ceiling, where there is nothing.', g: '{b} got {a}’s bylaw scrapped by reading it aloud' },
  { h: 'Only Copy of Law Used for Shopping List', b: 'The rule {that} is no longer in force, since {b} wrote a shopping list on the only copy and took it to the shops. {a}, who had fought for it, has recovered the list. Under the terms of what remains, the town must buy leeks.', g: '{b} wrote a shopping list on the only copy of {a}’s bylaw' },
  { h: 'Protest March Goes Wrong Way', b: 'A march led by {b} has brought down the rule {that}. It set off away from the town hall and had to come back past {a}’s house, where it was mistaken for support. {a} came out and waved, and joined it for some distance.', g: '{b} led a march against {a}’s bylaw, and {a} joined it by mistake' },
]

function violate(w: World, law: Law): void {
  if (!w.laws.includes(law) || w.memo.has('sub judice:' + law.event)) return
  const a = w.get(law.by), k = w.get('ivor')
  const b = w.someone(r => (w.grudge(a, r) ? 5 : 1), [a, k])
  const first = law.breaches === 0 && a !== k && OBEYED[law.breach] && w.every('obeyed:' + law.breach, 330) ? OBEYED[law.breach] : undefined
  const t = first ?? w.pick('breach', BREACH)
  law.breaches++
  const own = t === BREACH[2]
  const e = w.emit({ kind: 'breach', section: 'Constabulary', place: first ? first.at ?? 'square' : 'police', who: { b, ...(own || (first && t.b.includes('{a')) ? { a } : {}), ...(t.b.includes('{k') ? { k } : {}) }, vars: { breach: law.breach }, head: t.h, body: t.b, gist: t.g, cause: law.event, weight: first ? 6 : 4 })
  if (own) w.resent(a, b, e, 36)
  else w.resent(b, a, e, 30)
  if (law.breaches >= law.limit) {
    if (w.rng.chance(0.6)) w.laterOn('repeal', 'Tuesday', () => {
      if (!w.laws.includes(law) || w.memo.has('sub judice:' + law.event)) return
      w.laws = w.laws.filter(l => l !== law)
      const r = w.pick('repeal', REPEAL)
      const e2 = w.emit({ kind: 'repeal', section: 'Council', place: 'hall', who: { b, a }, vars: { law: law.text, that: `that ${law.text}` }, head: r.h, body: r.b, gist: r.g, cause: [e, w.event(law.event)], weight: 5 })
      w.resent(a, b, e2, 34)
    }, 2, 19)
  } else w.later('breach', w.rng.int(12, 28), () => violate(w, law))
}

/** Tuesday evenings. Grievances raised by other storylines are decided here, largely on personal grounds. */
export function councilMeets(w: World): void {
  // What has been settled lately is not settled again.
  w.motions = w.motions.filter(m => w.day - (w.memo.get('ruled:' + m.law) ?? -999) > 150)
  const m = w.motions.shift()
  if (!m) return
  const a = w.get(m.by)
  const voters = w.residents.filter(r => r !== a && w.rng.chance(0.4))
  const score = (r: (typeof voters)[number]) => w.feeling(r, a) + w.rng.int(-22, 40)
  const yes = voters.filter(r => score(r) >= 0).length
  const no = voters.length - yes
  const vars = { that: `that ${m.law}`, law: m.law, x: yes, y: no }
  const enemy = w.someone(r => Math.max(0.5, 20 - w.feeling(r, a)), [a, w.get('ivor')])
  // Most votes are a line in brief. The council's own affairs come first, and what a law does to people is the better story.
  const g = w.grudge(enemy, a)
  const told = w.memo.get('business') !== w.day && w.every('vote', 12)
  if (yes > no) {
    w.memo.set('ruled:' + m.law, w.day)
    const spite = told && g !== undefined && g.event !== m.cause
    const t = spite ? w.pick('spite', SPITE) : w.pick('passed', PASSED, p => p !== PASSED[0] || m.law.length < 48)
    const e = w.emit({ kind: 'law', section: 'Council', place: 'hall', who: { a, c: enemy }, vars: { ...vars, quarrel: g && w.event(g.event).gistShort }, head: t.h, body: t.b, gist: `the council ruled, at {a}’s request, ${vars.that}`, cause: spite ? [w.event(m.cause), w.event(g.event)] : m.cause, weight: told ? 5 : 2 })
    const law: Law = { id: e.id, text: m.law, breach: m.breach, event: e.id, by: a.id, breaches: 0, limit: w.rng.chance(0.3) ? 2 : 1, day: w.day }
    w.laws.push(law)
    // Plenty of laws are simply forgotten about.
    if (OBEYED[m.breach] || w.rng.chance(0.5)) w.later('breach', w.rng.int(4, 14), () => violate(w, law))
  } else {
    const t = w.pick('failed', FAILED)
    const e = w.emit({ kind: 'motionFailed', section: 'Council', place: 'hall', who: { a, c: enemy }, vars, head: t.h, body: t.b, gist: t.g, cause: m.cause, weight: 4 })
    w.resent(a, enemy, e, 36)
  }
}

