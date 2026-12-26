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
  /** Takes up an earlier argument again, once that has had time to be missed. */
  needs?: string
  when?: (w: World) => boolean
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
    about: 'a penny at the tea room', after: ['Saucer Was Customer’s Own', '{a} has compared the saucer with the set in {a.their} kitchen, which has been one short since 2006, and it is {a.theirs}. {a.They} told {b} at once, as it affected the figures. {b} has taken the penny off the board and sent {a} a bill for looking after a saucer. {a} has been through the bill and found that it was 4p too low.', '{a} found that the saucer had been {a.their} own all along, and {b} billed {a.them} for storage'],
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
  {
    about: 'the bench in the square, again', needs: 'the bench in the square', after: ['Bench Closed for Crumble', 'The bench in the square was closed to the public for twenty minutes on Sunday while {a} and {b} had crumble on it. Portions were weighed. {a} has put the level away in a drawer. {a.They} said that one could tell by now.', '{a} and {b} ate equal amounts of crumble to keep the bench level'],
    a: 'cuthbert', b: 'gareth', end: 'friends',
    letters: [
      ['a', 'I was in bed on Thursday with my chest. I am told that {b.short} was seen on the bench by himself, in the middle.', 'with a chest'],
      ['b', 'It is the only way for one person to keep it level. I was there for two hours. I did not enjoy it, and I had nobody to tell.', 'the middle'],
      ['a', 'I am much better. I find that I have lost four pounds, however, and on Monday we were an eighth of an inch out. I did not say anything at the time as {b.short} looked so pleased to see me.', 'left-hand end'],
      ['b', 'I had noticed. I have not had a pudding since Tuesday. It should be right by the weekend.', 'right-hand end'],
      ['a', 'There is no need for {b.short} to go without. I have made a crumble. If we each have the same amount it cannot make any difference.', 'left-hand end'],
    ],
  },
  {
    about: 'a detention', after: ['Detention Served in Room 3', '{a} went to the school on Thursday and served a detention given to {a.them} in 1981. It was held in Room 3, as a compromise. {b} took the register. The offence had been talking. {b} has given {a.them} another one for next Thursday, for the same thing.', '{a} served a detention from 1981, and {b} gave {a.them} another'],
    a: 'lionel', b: 'edith', end: 'friends',
    letters: [
      ['a', 'In 1981 {b.short} gave me a detention for talking. I went along to Room 2 and she never came. I have wondered ever since if it counts.', 'the Swan'],
      ['b', 'It does not count. It was Room 4. I was in Room 4.', 'headmistress, retired'],
      ['a', 'I stopped in Room 2 until a quarter past six. The caretaker had to let me out. I had always thought that she had forgotten me.', 'Room 2'],
      ['b', 'I stayed until seven. I did not forget children. I was under the impression that one had forgotten me.', 'Room 4'],
      ['a', 'I have got somebody to mind the bar on Thursday.', 'the Swan'],
    ],
  },
  {
    about: 'a bowl that leans', after: ['Bowls Lean on Each Other', '{a} left a table outside {b}’s door, having had it tested. {b} has made a new bowl on it. The new bowl leans the other way. {a} has stood it next to the first one in the window of the florist’s, where neither of them has moved since. A customer has asked for the pair.', '{b} made {a} a second bowl, leaning the other way, to hold up the first'],
    a: 'clementine', b: 'kenji', end: 'friends',
    letters: [
      ['a', 'I have bought a bowl from {b.short} and it leans to the left. I have had to put all of the tulips on the right, and they do not know why.', 'florist'],
      ['b', 'The bowl is straight. {a.short} should look at her table.', 'potter'],
      ['a', 'I have looked at the table. I put a marble on it and the marble stayed where it was.', 'florist, with marble'],
      ['b', 'I have never had a marble do that. I should be interested to know where {a.short} got the table.', 'potter'],
      ['a', 'I had been going to ask for my money back. I did not know that he had only ever had the one table.', 'florist'],
    ],
  },
  {
    about: 'a biscuit at the bank', after: ['Second Biscuit Will Require Notice', '{b} is now allowed one biscuit a day at the bank, on filling in a slip. On Wednesday {b.they} asked for two. {a} said that a sum of that size would need two days’ notice. {b} has given it, and has been guarding the tin in the meantime.', '{b} gave {a} two days’ notice of wanting a second biscuit'],
    a: 'leyla', b: 'vernon', end: 'friends',
    letters: [
      ['a', 'On Monday there were fourteen biscuits in a tin at the bank. On Tuesday there were thirteen. I would ask the person to come forward. I shall not be answering questions about the tin.', 'manager'],
      ['b', 'As the bank’s security guard I have taken charge of this. The ginger biscuit was removed at twenty to twelve by a man of about my height.', 'security'],
      ['a', 'I did not say that it was a ginger one.', 'manager'],
      ['b', 'I have now followed the man home on three nights. He goes to my house. He has a key. I would ask everybody to remain calm.', 'security, outside my house'],
      ['a', 'I have had {b.short}’s wife on the telephone. He may have one biscuit at eleven o’clock, if he will go indoors. It will be entered as a withdrawal.', 'manager'],
    ],
  },
  {
    about: 'a man in the front pew', after: ['Methodists Get Undertaker of Their Own', 'The Methodists have had an undertaker over from Upper Wickling to sit at the front, and are up by nine. {a} has the figures. {a.They} {a.has} given {b} a cushion and a better pencil, and has asked whether {b.they} could look at people for a little longer.', '{a} gave {b} a better pencil, to keep up with the Methodists'],
    a: 'prudence', b: 'alastair', end: 'friends',
    letters: [
      ['a', 'There is a man in the front pew who turns round during the hymns, looks along the rows, and writes something down. People are finding it difficult to sing.', 'vicar'],
      ['b', 'I am sorry if I have put anybody off. It is only heights. I like to be ready.', 'undertaker'],
      ['a', 'Since {b.short} wrote there have been six more people in church than usual, all of them standing up very straight. I should not like him to stop at once.', 'vicar'],
      ['b', 'I had noticed the standing up. One gentleman has gained an inch and a half since Easter. I have had to start the book again.', 'undertaker'],
      ['a', 'We were thirty-one on Sunday. I happen to know that the Methodists were twenty-eight.', 'vicar, thirty-one'],
    ],
  },
  {
    about: 'a guitar at sunrise', after: ['Musician Puts Guitar Away Before Audience of Eleven', '{b} put {b.their} guitar away at ten past six on Sunday morning in front of eleven people lying on mats. {b.They} closed the lid and did up both catches. {a} said that there was not a sound afterwards. {b} was asked to do the second catch again.', 'eleven people came to hear {b} put {b.their} guitar away for {a}'],
    a: 'fern', b: 'theo', end: 'friends',
    letters: [
      ['a', 'To the person who plays the guitar at six in the morning: there are four of us on mats underneath your window, trying to arrive at silence. We got there on Tuesday and you started.', 'on a mat'],
      ['b', 'I do not play at six in the morning. That is the end of the night before.', 'upstairs'],
      ['a', 'We have talked it over and we did like the last one, on Friday. It was very short, with two clicks in it. Could we have more like that?', 'on a mat'],
      ['b', 'That was not one of mine. That was me putting it back in the case.', 'upstairs'],
      ['a', 'Then would {b.short} mind putting it back in the case at ten past, when everybody has got here?', 'on a mat, with others'],
    ],
  },
  {
    about: 'a business card', after: ['Further Details Received', 'A second card has come through {a}’s door. It reads “Thursday, seven o’clock, your house, soup”. {a} has put it on the mantelpiece with the first. {a.They} said that it was more than {a.they} had been led to expect. {b} was early.', '{b} sent {a} the details, and they were about soup'],
    a: 'desmond', b: 'rupert', end: 'friends',
    letters: [
      ['a', 'Eleven weeks ago somebody put a card through my door. It says “Rupert Lyle. Details to follow”. They have not come. I have asked at the post office.', 'plumber'],
      ['b', 'I can tell {a.short} that things are at a sensitive stage.', 'details to follow'],
      ['a', 'I am not complaining. I have told four customers that I cannot come out, as I am waiting in for details. One of them has a bath on its side.', 'plumber, at home'],
      ['b', 'I did not know that anybody kept the card. I would be grateful if {a.short} could tell me what it says on the back, as I have run out.', 'details to follow'],
      ['a', 'He came round for a look at the card. There is nothing on the back. He sat down for a bit and then he said that there were no details. I had thought not. I had soup on, so he had some.', 'plumber'],
    ],
  },
  {
    about: 'a bee', when: w => w.get('hollis').secretOut === undefined, after: ['Jar of Honey Took Entire Hive', '{b} has given {a} a jar of honey. It is a very small jar, and about a teaspoon full. {b} told {a.them} that the whole hive had been working on it for months. {a} said that {a.they} could tell, and that they must all be very tired.', '{b} gave {a} a teaspoon of honey from the whole hive'],
    a: 'josie', b: 'hollis', end: 'friends',
    letters: [
      ['a', 'There is a bee that comes to our top field at about ten. I have been looking out for it all year and I have only ever seen the one.', 'farm'],
      ['b', 'I keep a great many bees. They are very alike.', 'beekeeper'],
      ['a', 'I have put a dab of blue paint on ours, so as to know it from the others. I have since seen it at the church, at the pond, and on {b.short}’s sleeve.', 'farm, with brush'],
      ['b', 'A number of my bees have blue on them. I would rather not go into it.', 'beekeeper'],
      ['a', 'I went by last night and {b.short} was sitting beside the hives with a pot of blue paint and a very small brush, not doing anything. I should like to say that I was wrong. There were hundreds.', 'farm'],
    ],
  },
  {
    about: 'a suitcase', after: ['Suitcase Reaches Bridge', '{b} took {b.their} suitcase out on Sunday and got as far as the bridge, which is farther than it has ever been. {b.They} had a sandwich there, looked over, and came back for the early shift. {a} had waited at the corner all afternoon. {a.They} said that it was to see how the wheel did.', '{b} got as far as the bridge with a suitcase that {a} had mended'],
    a: 'ivor', b: 'dora', end: 'friends',
    letters: [
      ['a', 'A person has been seen going past the constabulary with a suitcase every evening at seven, and coming back with it at ten past. I should be glad to know that everything is in order.', 'constable'],
      ['b', 'It is my suitcase and I am taking it out. I did not think that there was a law against it.', 'bakery'],
      ['a', 'I have looked and there is not one. I was only going to mention that it has a bad wheel. It pulls to the left.', 'constable'],
      ['b', 'It has always pulled to the left. I had not put that together with always ending up back at the bakery.', 'bakery'],
      ['a', 'I have seen to the wheel. I tried it up and down the cell and it goes quite straight. I did not know whether I ought to.', 'constable'],
    ],
  },
  {
    about: 'an elbow', after: ['Actress Recognised by Visitor', 'A visitor to the tea room asked {a} on Monday if {a.they} {a.was} the lady in the photograph. {a.They} had been leaning on the counter at the time, and {a.has} leaned on it every day since. {b} went to take another picture. {b.They} {b.was} asked to put the plant back.', 'a visitor recognised {a} from {b}’s photograph of {a.their} elbow'],
    a: 'odette', b: 'felix', end: 'friends',
    letters: [
      ['a', 'This newspaper has printed a photograph of a large plant at the Playhouse, with the words “and others”. I am the others.', 'actress'],
      ['b', 'I took the photograph. I did ask if there was anybody behind the plant, and a voice said “Take it”.', 'reporter'],
      ['a', 'That is a thing one says. My hand can be seen quite clearly on the left. It is a well-known hand and it ought to have been given its name.', 'actress'],
      ['b', 'I have been through all the others that I took that day. In one of them I had gone round to the back of the plant, and there is an elbow.', 'reporter'],
      ['a', 'I should like twelve copies of the elbow. I shall be signing them.', 'actress'],
    ],
  },
  {
    about: 'a pie', after: ['Cook Receives Note', '{a} had two helpings at the Reasonable Swan on Friday and left a note under the plate. {b} took it into the kitchen to read it by herself. There was nothing written on it. It has been framed, and is up behind the bar.', '{a} left {b} a note with nothing on it, and {b.they} had it framed'],
    a: 'yusuf', b: 'beryl', end: 'friends',
    letters: [
      ['a', 'On Monday I had the Shepherd’s Reward at the Reasonable Swan, and on Tuesday I had the Harvest Parcel. They were the same pie. On Tuesday it was tired.', 'mechanic'],
      ['b', 'There is one dish. There has always been one dish. It has a different name every day so that people have something to look forward to.', 'kitchen'],
      ['a', 'I do not say that there is anything wrong with it. I say that it has been going for thirty years without a rest. I would give it a Wednesday off.', 'mechanic'],
      ['b', 'I gave it Wednesday off. Eleven people came in anyway and sat looking at the table. I shall not be doing that again.', 'kitchen'],
      ['a', 'I was one of the eleven. I think that we were the ones who needed the rest.', 'mechanic'],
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
      w.later('letter', w.rng.int(2, 5), () => { w.memo.set('letters-end:' + c.about, w.emit({ kind: 'letterafter', section: 'Society', place: 'square', who: people, cause: e, weight: 5, head, body, gist }).id) })
    }
    if (c.law) w.motions.push({ law: c.law[0], breach: c.law[1], by: c.a, cause: e.id })
  }
  next(0, c.needs ? w.event(w.memo.get('letters-end:' + c.needs)!) : undefined)
}

const rested = (w: World, about: string) => w.memo.has('letters-end:' + about) && w.day - w.event(w.memo.get('letters-end:' + about)!).day > 90

export const letters: Starter[] = [{
  name: 'letters', rest: 18, weight: w => (w.day < 2 ? 0 : 3),
  run: w => {
    const ready = CORRESPONDENCES.filter(c => w.day - (w.memo.get('letters:' + c.about) ?? -999) > 360 && (!c.when || c.when(w)) && (!c.needs || rested(w, c.needs)))
    if (!ready.length) return
    const c = w.pick('correspondence', CORRESPONDENCES, c => ready.includes(c))
    w.memo.set('letters:' + c.about, w.day)
    correspond(w, c)
  },
}]
