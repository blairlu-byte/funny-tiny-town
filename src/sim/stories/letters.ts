import type { Starter, World } from '../world.ts'
import type { TownEvent } from '../types.ts'

/**
 * Correspondences: arguments carried on through the letters page over several weeks, which then end.
 * Lines alternate as given. Inside a letter other people are always `{x.short}`.
 */
interface Correspondence {
  about: string
  a: string
  b: string
  /** [writer, letter, how it is signed] */
  letters: ['a' | 'b', string, string][]
  end: 'friends' | 'enemies' | 'quits'
  /** What came of it, some days later: headline, body, gist. */
  after?: [string, string, string]
  law?: [text: string, breach: string]
}
export const CORRESPONDENCES: Correspondence[] = [
  {
    about: 'the bench in the square', after: ['Two Share Bench; Level Confirmed', '{a} and {b} were seen on the bench in the square on Sunday, one at each end. {a} had the level on {a.their} knee. {a.They} said that it was reading true, and that neither of them could now get up until the other did.', '{a} and {b} sat at either end of a bench to keep it level'],
    a: 'cuthbert', b: 'gareth', end: 'friends',
    letters: [
      ['a', 'The bench in the square is a quarter of an inch lower at the left-hand end. I do not say that anybody is to blame. I have measured it on six mornings.', 'with a level'],
      ['b', 'I sit at the left-hand end of the bench referred to by {a.short}. I have always sat there. I would ask him to say what he means.', 'left-hand end'],
      ['a', 'I mean three-eighths of an inch. It has got worse since {b.short} wrote.', 'with a better level'],
      ['b', 'In order to put a stop to this I have been sitting at the right-hand end since Monday. The view is poor and I hope that {a.short} is satisfied.', 'right-hand end'],
      ['a', 'The bench is now level. I went on Tuesday to make sure, and on Wednesday, and there was nothing to do. {b.short} is welcome to go back to the left. I could keep an eye on it.', 'most mornings'],
    ],
  },
  {
    about: 'a penny at the tea room', after: ['Tea Room Adds Third Price', 'The board at the tea room now gives a price for tea, a price for the cup, and a price for {a}. {b} said that it was the same as for anybody else, but that {b.they} had wanted it written down. {a} has asked for a copy, for the accounts.', '{b} put a separate price for {a} on the tea room board'],
    a: 'winifred', b: 'moira', end: 'enemies',
    letters: [
      ['a', 'On Tuesday I was charged 41p for a cup of tea at the tea room. The board says 40p. I have the receipt and I am prepared to be reasonable.', 'with receipt'],
      ['b', 'The penny is for the saucer. {a.short} has been using a saucer since 2006 and this is the first we have heard of it.', 'proprietor'],
      ['a', 'I was not told that the saucer was separate. I have looked into it, and at a penny a visit I have now paid for the saucer eleven times over. I have accordingly brought it home.', 'with saucer'],
      ['b', 'We have eleven saucers and there should be twelve. I name nobody. {a.short} will find that the cup is now 52p, to cover the loss of the saucer.', 'eleven saucers'],
      ['a', 'I now take my tea at home, where it comes to 6p. I use the saucer. I should like {b.short} to know that it is chipped, and that I have had to put that in the accounts.', 'at home'],
    ],
  },
  {
    about: 'a cushion at the bus shelter', after: ['Cushion Back at Shelter', 'The cushion has been returned to the bus shelter. {b} took it down on Thursday, in a cover that buttons. {a} said that {a.they} had not been expecting anybody. {a.They} had been standing since seven, so as not to be found sitting.', '{b} brought {a} back a cushion in a cover that buttons'],
    a: 'hamish', b: 'gwendolyn', end: 'friends',
    letters: [
      ['a', 'Somebody has left a cushion at the bus shelter. I did not ask for one. I have put it to one side, where the person can find it.', 'at the shelter'],
      ['a', 'Further to my letter about the cushion, nobody has come. I sat on it for a short time on Thursday, in order to form a view.', 'at the shelter, seated'],
      ['a', 'The cushion has gone. I make no complaint, as it was not mine. I would only say that it was there on Sunday and that I noticed.', 'at the shelter, as before'],
      ['b', 'The cushion is on my line. It will be dry on Thursday. I have known about {a.short}’s back since 1998, as I read the letter from the hospital.', 'post office'],
      ['a', 'Thursday will be fine.', 'at the shelter'],
    ],
  },
  {
    about: 'the dog at number 14', after: ['Dog Now Waits for Postman, Facing Wrong Way', 'The dog at number 14 has begun to wait at the gate for {a}. He faces the hedge. {a} walks round to where the dog is looking before handing over the post. {b} has said that there is no medical reason to do this, and has not asked {a.them} to stop.', 'the dog at number 14 began to wait at the gate for {a}'],
    a: 'percy', b: 'nadia', end: 'friends',
    letters: [
      ['a', 'I wish to raise the matter of the dog at number 14. He does not bark or bite. He looks at me as though he had been told to expect somebody better. It has been nine years.', 'on the round'],
      ['b', 'I have been to see the dog that {a.short} wrote in about. He is thirteen and cannot see as far as the gate. He is not looking at anybody. He is just facing that way.', 'veterinary surgeon'],
      ['a', 'I do not know what to do with {b.short}’s letter. I had changed my cap for that dog. I had changed it twice.', 'on the round'],
      ['a', 'On Friday I went right up to the dog at number 14, so that he could see me. He had a good look. Then he went and got his owner. I am taking it as a start.', 'on the round, with cap'],
    ],
  },
  {
    about: 'a clothes brush', after: ['Second Brush Appears in Hall', 'There are now two clothes brushes in the hall of {a} and {b}, one on each hook. {a} feels that it ought to have been discussed. {b} says that it was, and that we printed it.', '{b} bought a second clothes brush for the first hook'],
    a: 'walter', b: 'ursula', end: 'friends',
    letters: [
      ['a', 'To whoever keeps moving the clothes brush: it lives on the second hook. It has been on the first hook three times this month.', 'hall'],
      ['b', 'In reply to the letter about the clothes brush: only two people live in the house concerned. I do not see why this has to go through a newspaper.', 'kitchen'],
      ['a', 'I would have mentioned it at home but I was told in 1991 that I go on about things. I have therefore gone on about it here.', 'hall'],
      ['b', 'I was talking about the clock. I have never minded about the brush. He may go on about the brush.', 'kitchen'],
      ['a', 'It was on the second hook this morning. I have nothing further to say, and have said so, at some length, over breakfast.', 'kitchen'],
    ],
  },
  {
    about: 'a step at the museum', a: 'colin', b: 'oswald', end: 'enemies', law: ['where a sign gives warning of a step there shall be a step', 'failing to provide a step'],
    letters: [
      ['a', 'There is a sign at the entrance to the Museum of Gravel which says “Mind the Step”. There is no step. Somebody could be looking for it.', 'safety inspector'],
      ['b', 'There was a step. It was taken out in 2004 on the advice of {a.short}. The sign was put up in 2003, also on the advice of {a.short}.', 'curator'],
      ['a', 'I have been through my files. In 2003 I recommended a sign, and in 2004 I recommended no step. I did not at any time recommend both. I cannot be expected to have remembered the first while doing the second.', 'safety inspector'],
      ['b', 'On Saturday a visitor to the museum read the sign, looked down, and walked into the door. He was our second visitor this year. I hope that {a.short} is pleased with his files.', 'curator'],
      ['a', 'I have given this a good deal of thought and have written to the council to ask for the step to be put back.', 'safety inspector'],
    ],
  },
  {
    about: 'custard tins', after: ['Doctor Seen With Rhubarb', '{b} has bought rhubarb, and took the long way home with it. {a} reports that there was one tin in the bin this week. It had been put at the top, where it could be counted.', '{b} got down to one tin of custard a week, and left it where {a} would see'],
    a: 'stanley', b: 'anselm', end: 'friends',
    letters: [
      ['a', 'There is a house in Mill Lane that puts out seven custard tins a week. I am not making anything of it. I only want to know that everything is all right.', 'refuse'],
      ['b', 'I live in Mill Lane. I should like it to be known that there are other houses in Mill Lane.', 'surgery'],
      ['a', 'There are two other houses in Mill Lane. One is empty, and the other one is allergic. It was nine this week.', 'refuse'],
      ['b', 'It has been a long winter and people tell me about their feet all day. I do not see that it is anybody’s business what a person has in a bowl afterwards.', 'surgery'],
      ['a', 'Four this week, and all of them rinsed. I have not said anything to anybody. I just thought that he ought to see it written down.', 'refuse'],
    ],
  },
  {
    about: 'currants', after: ['Buns to Be Sold by Number', '{b} has put a card in front of each currant bun with the number of currants on it. This took from four o’clock until opening, and there was no bread. {a} bought a seventeen, counted it on the pavement, and went back in to pay for eighteen.', '{b} counted the currants in every bun, and {a} found one more'],
    a: 'philippa', b: 'harold', end: 'quits',
    letters: [
      ['a', 'On three occasions I have bought a currant bun from Pell & Daughter which contained four currants. I am advised, by me, that this is the least it could contain and still be called one.', 'without prejudice'],
      ['b', 'Nobody has ever counted. I have been baking for forty-one years. I should like {a.short} to think about what sort of person counts.', 'baker'],
      ['a', 'I enclose a table. It covers sixteen buns. I have shown the mean.', 'without prejudice'],
      ['b', 'I have now counted one myself, and it took me most of the evening. It had nineteen. {a.short} has been buying the ones from the end of the tray, which are a penny less because they have not got many currants in. There is a card that says so.', 'baker, up late'],
      ['a', 'I have seen the card. I am still not in a position to comment on it. I had two of the nineteens this morning and they were very nice.', 'without prejudice'],
    ],
  },
  {
    about: 'whether he laughed', after: ['Clerk Breathes Out at Playhouse', '{a} has been back to the Playhouse, where {b} told {a.them} the thing about the ladder for a third time. {a} breathed out. {a.They} went home, thought it over, and entered it in the minutes as a laugh.', '{a} breathed out at the Playhouse and entered it as a laugh'],
    a: 'nigel', b: 'rosalind', end: 'friends',
    letters: [
      ['a', 'The minutes of last month’s meeting record me as having laughed. I took those minutes myself and I cannot account for it. I should like it to be amended to “breathed out”.', 'town clerk'],
      ['b', 'I was at the meeting. It was a laugh. I have been in the theatre for forty years and have waited for enough of them.', 'director'],
      ['a', 'I have spoken to four people who were sitting near me. Two heard nothing, one recalls “a sort of hinge”, and one said that it was nice. I do not feel that this settles it.', 'town clerk'],
      ['b', 'If {a.short} would like to come to the Playhouse on Thursday I will tell him the thing about the ladder again and we can both listen.', 'director'],
      ['a', 'I went to the Playhouse. I withdraw my letter. The minutes are correct, and I have initialled the laugh.', 'town clerk'],
    ],
  },
  {
    about: 'rain on a farmer', after: ['Forecast Gains Line for One Farmer', 'The forecast now has a line for {a}, below the one for the region. On Tuesday it read “Wet, as he will have noticed”. {b} telephones the farm at six each morning to ask. {a} has moved the telephone nearer to the door.', '{b} gave {a} a line of {a.their} own in the forecast'],
    a: 'bart', b: 'lucinda', end: 'friends',
    letters: [
      ['a', '{b.short} said on Monday that it would be dry. I have a coat here that would like to hear her say it again.', 'lower field'],
      ['b', 'The forecast is for the region. {a.short} is not a region.', 'weather desk'],
      ['a', 'I was wet across four fields. I do not know how many it takes.', 'four fields'],
      ['b', 'I went out to Hensley Farm to see {a.short}’s fields for myself. It was raining. I had not expected it to be so close to the ground.', 'weather desk, drying'],
      ['a', 'She stood in it for an hour and wrote it down. Then she asked me what it was generally like up here. I did not know what to say. Nobody has asked before. I said that it varied.', 'lower field'],
    ],
  },
  {
    about: 'two halves of a ladder', after: ['Bulb Changed; Nobody Saw Anything', 'The bulb over the door of Oddy’s Stores is working again. {a} did not see anybody change it. {b} did not see anybody either, and mentioned that there is a good view from up there. Both halves of the ladder were back indoors by nine.', 'somebody changed the bulb over {a}’s door with both halves of a ladder'],
    a: 'agnes', b: 'barnaby', end: 'quits',
    letters: [
      ['a', 'To the owner of the top half of a certain ladder: the bottom half is in very good order. I mention it for information.', 'Oddy’s Stores'],
      ['b', 'The top half is also in very good order. It is not for sale.', 'Everything Else'],
      ['a', 'Nobody asked. There happens to be a bulb out over my door. It has been out since the ninth. I manage.', 'Oddy’s Stores'],
      ['b', 'I have seen it. I can see it from my bed. It is at about the height that a person could reach if he had both halves.', 'Everything Else'],
      ['a', 'Somebody has left a candle on my step, with a price on it. It was 15p. I have put 15p on his step. That is all that has happened and I do not want it read into.', 'Oddy’s Stores'],
    ],
  },
]
const OPENED = ['{a} wrote to this newspaper about {about}', '{a} raised the subject of {about} on our letters page']
const AGAIN = ['{a} wrote again about {about}, as nobody had answered']
const REPLIED = ['{a} answered {b} in this newspaper on the subject of {about}', '{a} wrote again about {about}, with {b} in mind']
const CONTINUED = [...REPLIED, '{a} and {b} carried on writing to this newspaper about {about}']
const CLOSED = ['{a} had the last word on {about}, and {b} let {a.them}', '{a} wrote for the last time about {about}, and {b} left it there']

function correspond(w: World, c: Correspondence): void {
  const people = { a: w.get(c.a), b: w.get(c.b) }
  const next = (i: number, cause?: TownEvent) => {
    const [k, text, signed] = c.letters[i]!
    const from = people[k], to = people[k === 'a' ? 'b' : 'a'], last = i === c.letters.length - 1
    const alone = !c.letters.slice(0, i).some(l => l[0] !== k) // Nobody has answered yet.
    const e = w.emit({
      kind: 'letter', section: 'Society', place: 'paper', who: alone ? { a: from } : { a: from, b: to }, vars: { about: c.about }, cause, weight: 2,
      head: '{a.last} Writes In', body: `“${text.replaceAll('{a.short}', people.a.title + ' ' + people.a.last).replaceAll('{b.short}', people.b.title + ' ' + people.b.last)}”`,
      gist: alone ? w.pick(i ? 'again' : 'opened', i ? AGAIN : OPENED) : last ? w.pick('closed', CLOSED) : w.pick('replied', i > 1 ? CONTINUED : REPLIED),
    })
    w.letter(from, text, `${from.first} ${from.last}, ${signed}`, people, e)
    if (!last) return w.later('letter', w.rng.int(3, 7), () => next(i + 1, e))
    if (c.end === 'friends') w.forgive(people.a, people.b)
    if (c.end === 'enemies') { w.resent(people.a, people.b, e, 40); w.resent(people.b, people.a, e, 40) }
    if (c.after) {
      const [head, body, gist] = c.after
      w.later('letter', w.rng.int(2, 5), () => { w.emit({ kind: 'letterafter', section: 'Society', place: 'square', who: people, cause: e, weight: 5, head, body, gist }) })
    }
    if (c.law) w.motions.push({ law: c.law[0], breach: c.law[1], by: c.a, cause: e.id })
  }
  next(0)
}

export const letters: Starter[] = [{
  name: 'letters', rest: 17, weight: w => (w.day < 2 ? 0 : 3),
  run: w => {
    const ready = CORRESPONDENCES.filter(c => w.day - (w.memo.get('letters:' + c.about) ?? -999) > 300)
    if (!ready.length) return
    const c = w.pick('correspondence', CORRESPONDENCES, c => ready.includes(c))
    w.memo.set('letters:' + c.about, w.day)
    correspond(w, c)
  },
}]
