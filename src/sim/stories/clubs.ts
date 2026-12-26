import type { Starter, World } from '../world.ts'
import type { Resident, TownEvent } from '../types.ts'

/** Every club is founded, divides over something small, and ends. {a} founds it, {b} leads the breakaway. */
interface Club { name: string; at: string; found: [string, string]; split: [string, string, string]; end: [string, string, string] }
const CLUBS: Club[] = [
  { name: 'the Book Club', at: 'library', found: ['Book Club Formed, Awaits Book', '{a} has founded a book club. Fourteen people came to the first meeting and nobody had thought to bring one. They discussed what they would have said. {b} disagreed with most of it.'],
    split: ['Book Club Divides Over Whether to Read', 'The Book Club has split in two. The faction led by {b} holds that members should read the book. The founder, {a}, has called this “gatekeeping”. Both sides claim the biscuits.', '{b} led a breakaway from {a}’s Book Club, over whether to read the book'],
    end: ['Rival Book Clubs Reunited by Same Overdue Notice', 'The two book clubs have closed after it was found that they had been waiting for the same copy, which {a} had lent to {b}, who had it at home and was enjoying it. There is talk of a film club.', 'both book clubs closed because {b} had the only copy of the book'] },
  { name: 'the Walking Group', at: 'square', found: ['Walking Group to Set Off When Ready', '{a} has started a walking group. It met at eight and by eleven had agreed on a pace. {b} brought a flask, a whistle and a second pace. They will try again next week.'],
    split: ['Walkers Part Company at Stile', 'The Walking Group has broken in two at a stile. {b} went over it and {a} went round, and each has been joined by those who agree. The two groups passed one another at the pond without speaking, one of them clockwise.', '{a}’s Walking Group split at a stile, with {b} going over it'],
    end: ['Walking Groups Meet Head-On in Lane', 'The two walking groups met in a narrow lane on Sunday, and neither would step back. They were there until dusk. {a} and {b} have agreed to disband them, and everybody was driven home.', 'the two walking groups met in a narrow lane, and neither {a} nor {b} would step back'] },
  { name: 'the Choir for People Who Cannot Sing', at: 'church', found: ['Choir Seeks Those Who Cannot Sing', '{a} is forming a choir for people who cannot sing. {b} was turned away at the door for a clean top C, which {b.they} said had slipped out. The first concert has been moved further away.'],
    split: ['Tuneless Choir Loses Members to Tune', 'The Choir for People Who Cannot Sing has divided, after several members led by {b} were found to be improving. {a} has asked them to leave and take their harmony with them. They were heard practising it in the lane.', '{b} was expelled from {a}’s tuneless choir for improving'],
    end: ['Two Choirs Cancel Each Other Out', 'The town’s two amateur choirs sang at the same time in the square on Saturday, and from a certain point beside the clock there was perfect silence. {a} and {b} have each called it their best work, and retired.', 'the rival choirs of {a} and {b} sang at once and cancelled each other out'] },
  { name: 'the Debating Society', at: 'hall', found: ['Debating Society Founded, After Discussion', '{a} has founded a debating society. The motion for the opening night, “This House Would Open a Window”, was carried after two hours. {b} spoke against, in a coat.'],
    split: ['Debating Society Cannot Agree Whether It Has Split', 'Members of the Debating Society are divided on whether it has divided. {b} says that it has, and has left to prove it. {a} says that this begs the question. A vote was tied at six all, with one side not recognising it.', '{b} left {a}’s Debating Society, which disputes it'],
    end: ['Debating Society Wins Argument, Loses Members', '{a} and {b} have ended the Debating Society, having each talked the other round. {a} now believes that it should close, and {b} that it should not. It has closed, with {b} holding the door.', '{a} and {b} each persuaded the other, and the Debating Society closed'] },
  { name: 'the Supper Club', at: 'tearoom', found: ['Supper Club to Rotate Between Homes', '{a} has set up a supper club, to be held at a different member’s home each week. {b} offered to go last. There are eleven members, and all of them have asked if they could go last too.'],
    split: ['Supper Club Ruptured by Scoring', 'The Supper Club has fallen apart over the news that {b} has been giving marks. {a} received a four for {a.their} fish pie, with the note “brave with the salt”. Those with a seven or more have formed a club of their own.', '{b} was found to have been marking the suppers, and gave {a} a four'],
    end: ['Supper Clubs Both Book Same Kitchen', 'The rival supper clubs of {a} and {b} arrived at the same house on Friday, each having understood that the other person was cooking. Nobody was. They had toast, and it scored a nine.', 'the two supper clubs met by mistake and had toast'] },
  { name: 'the Amateur Astronomers', at: 'farm', found: ['Astronomers to Look Up', '{a} has formed a society for amateur astronomers. It met in the lower field on Tuesday under full cloud and looked at that. {b} identified a dark bit. The minutes describe it as promising.'],
    split: ['Astronomers Fall Out Over Which Is Moon', 'The Amateur Astronomers have divided over an object that {a} says is the moon. {b} says that it is a different moon. Both groups observed it on Thursday from opposite sides of a hedge and reported seeing the same thing, bitterly.', '{a} and {b} fell out over which one was the moon'],
    end: ['Eclipse Missed During Vote on Eclipse', 'The two astronomical societies held a joint meeting to agree arrangements for the eclipse, and it happened during item four. {a} and {b} have wound them both up. The next one is in ninety years, and they are not speaking until then.', '{a} and {b} missed an eclipse while voting on arrangements for it'] },
  { name: 'the Society for the Preservation of the Old Wall', at: 'square', found: ['Society Formed to Preserve Wall', '{a} has launched a society for the preservation of the old wall behind the bank. Nobody has threatened it. {b} suggested that it be cleaned, and was asked to wait outside while this was discussed.'],
    split: ['Wall Society Divides Along Wall', 'The society for the old wall has separated into those who wish to preserve it as it is, under {a}, and those who wish to preserve it as it was, under {b}. They meet at the same time on different sides and pass notes through the hole that each wants to keep.', 'the wall society split, with {a} on one side of the wall and {b} on the other'],
    end: ['Wall Falls During Ceremony to Celebrate Wall', 'The old wall came down on Sunday when {a} attached a plaque to it. {b}, on the other side, was attaching a different one. Both plaques are undamaged, and refer to a wall.', 'the old wall fell down when {a} and {b} put plaques on both sides of it'] },
  { name: 'the Bridge Club', at: 'pub', found: ['Bridge Club Attracts Two Kinds of Person', '{a} has started a bridge club. Half of those who came had brought cards and the rest, led by {b}, had brought plans for a bridge. It was some time before anybody noticed.'],
    split: ['Bridge Club Builds Bridge, Will Not Cross It', 'The engineering wing of the Bridge Club, under {b}, has put up a bridge. The card wing, under {a}, is refusing to use it on principle. It goes from the pub to the pub.', '{b}’s half of the Bridge Club built an actual bridge, and {a} refused to cross it'],
    end: ['Bridge Club Folds; So Does Bridge', 'The Bridge Club has folded, as has the bridge, on which {a} and {b} were holding talks at the time. They were in the beer garden within a second and a half. Both described the talks as having broken down.', 'the bridge collapsed with {a} and {b} on it, and the club did likewise'] },
  { name: 'the Society of Early Risers', at: 'bakery', found: ['Early Risers to Meet at Five', '{a} has set up a society for people who get up early. The first meeting was at five in the morning. {b} had been there since four, and mentioned it.'],
    split: ['Early Risers Now Meeting Previous Evening', 'The Society of Early Risers has split over who is earliest. {b}’s faction moved its meeting to three, {a}’s to one, and both now begin at about teatime the day before. Several members have been late for the first time in their lives.', '{a} and {b} each held their early risers’ meeting earlier until it was the day before'],
    end: ['Early Risers All Oversleep', 'The two societies for early risers have been dissolved, after every member slept through Thursday. {a} was woken by {b}, knocking to say that {b.they} had won. It was half past two in the afternoon.', 'both societies of early risers overslept, and {b} woke {a} to claim victory'] },
  { name: 'the Local History Group', at: 'museum', found: ['History Group Finds Little', '{a} has formed a local history group. Its first finding is that nothing happened here before 1911, and that the thing in 1911 was a mistake. {b} has a different date for the mistake.'],
    split: ['Historians Divided on Whether Battle Took Place', 'The Local History Group is in two camps over a battle said to have been fought on the common. {b} believes that it was a battle, and {a} that it was a queue. They are to re-enact both on Saturday.', '{a} and {b} disagreed over whether an old battle had been a queue'],
    end: ['Re-enactment Settles Nothing, Injures Four', 'The battle on the common has been re-enacted, with {b}’s side fighting and {a}’s side queueing. The queue won. The history group has disbanded, on the grounds that it has now become part of its own subject.', 'the re-enacted battle was won by {a}’s queue'] },
]
const JOINED = ['{c} joined {club} and was made treasurer before sitting down', '{c} went to {club} by mistake, and has now been twice', '{c} resigned from {club} without having joined', '{c} applied to join {club} and has been put on a list of people to discuss', '{c} brought a cake to {club}, and it has been minuted', '{c} asked {club} what the point was, and a subcommittee has been formed']

export function foundClub(w: World, a: Resident, cause?: TownEvent): void {
  const c = w.pick('club', CLUBS)
  const b = w.someone(r => (w.has(r, 'pedantic', 'competitive', 'stubborn') ? 3 : 1), [a])
  const base = { section: 'Society' as const, place: c.at, vars: { club: c.name }, fame: c.name }
  const e = w.emit({ ...base, kind: 'club', who: { a, b }, head: c.found[0], body: c.found[1], gist: `{a} founded ${c.name}`, cause, weight: 4 })
  w.later('join', 2, () => {
    const x = w.someone(() => 1, [a, b]), t = w.pick('joined', JOINED)
    w.emit({ ...base, fame: undefined, kind: 'joined', who: { c: x }, head: '{c} Joins', body: t + '.', gist: t, cause: e, weight: 2 })
    w.warm(x, a, 12)
  })
  w.later('split', w.rng.int(5, 10), () => {
    const e2 = w.emit({ ...base, kind: 'schism', who: { a, b }, head: c.split[0], body: c.split[1], gist: c.split[2], cause: e, weight: 6 })
    w.resent(a, b, e2, 42); w.resent(b, a, e2, 32)
    w.later('clubEnd', w.rng.int(6, 12), () => {
      w.emit({ ...base, kind: 'clubEnd', who: { a, b }, head: c.end[0], body: c.end[1], gist: c.end[2], cause: e2, weight: 6 })
      if (w.rng.chance(0.4)) w.forgive(a, b)
    })
  })
}
export const clubs: Starter[] = [{ name: 'club', rest: 17, weight: () => 2.2, run: w => foundClub(w, w.someone(r => (w.isBusy(r) ? 0 : w.like('proud', 'cheerful', 'pedantic')(r)))) }]
