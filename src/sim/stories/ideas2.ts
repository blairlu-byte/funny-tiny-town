import type { Idea } from './ideas.ts'

/** The second volume of bad ideas. {a} has the idea; {b} is nearby, unfortunately. */
export const MORE_IDEAS: Idea[] = [
  {
    who: ['colin', 'anxious', 'kind'], what: 'the padded square', place: 'square', section: 'Town',
    start: { h: 'Square to Be Padded', b: '{a} is to pad the town square for the safety of the public, using mattresses given by residents. {b} had put {b.theirs} out to air, and has been thanked for it.', g: '{a} padded the town square with mattresses, including {b}’s' },
    mid: { h: 'Forty Asleep in Square', b: 'Trade has stopped in the padded square, where about forty people lay down on Tuesday and have not got up. {b} went to fetch {b.their} mattress and is thought to be among them.', g: '{b} went to get a mattress back from the padded square and fell asleep on it' },
    end: { h: 'Padding Removed After Best Night’s Sleep on Record', b: 'The mattresses have been taken up. {a} said that nobody had been injured, or upright. {b} got {b.theirs} back with eleven other people’s dents in it, and says that it has never been so comfortable.', g: 'the padding was removed, and {b}’s mattress came back with eleven other people’s dents' },
    law: ['the public may lie down only in private', 'lying down in public'],
  },
  {
    who: ['schemer', 'rupert', 'vain', 'proud'], what: 'the personal toll road', place: 'square', section: 'Enterprise',
    start: { h: 'Toll Booth Opens on Garden Path', b: '{a} has opened a toll road along {a.their} garden path. It costs 10p and leads to {a.their} front door, where people are asked what they want. {b}, who delivers a parish newsletter there, has bought a season ticket.', g: '{a} turned {a.their} garden path into a toll road, and {b} bought a season ticket' },
    mid: { h: 'Garden Path Reports Congestion', b: '{a} has added a fast lane to {a.their} garden path, over the begonias. {b} was held up for twenty minutes behind a wheelbarrow and is asking for a refund. Services are available at the birdbath.', g: '{b} was stuck in traffic on {a}’s garden path' },
    end: { h: 'Toll Road Bypassed by Gate', b: 'The toll road is to close, after {b} pointed out the side gate. {a} had not known about it. Everyone had been using it since Thursday except {b}, who had wanted to get the good out of the ticket.', g: '{b} pointed out the side gate, and {a}’s toll road collapsed' },
    law: ['a path may not be longer than it looks', 'operating a misleading path'],
  },
  {
    who: ['proud', 'edith', 'sylvia', 'pedantic'], what: 'the exams for adults', place: 'school', section: 'Town',
    start: { h: 'Adults to Sit Exam in Being Adults', b: '{a} is to hold an examination to establish who in the town is really an adult. It covers fuses, small talk and folding a sheet. {b} has asked what happens to those who fail, and has been seen practising with a pillowcase.', g: '{a} set an exam in being an adult, to {b}’s alarm' },
    mid: { h: 'Nine Pass Exam; Eldest Is Eleven', b: 'Results of the adulthood exam have been posted outside the school. Nine people passed, all of them children, who had come in out of the rain. {b} got two marks, for {b.their} name, and lost one for the way it was written.', g: '{b} scored one mark in {a}’s exam for adults' },
    end: { h: 'Children Hand Town Back', b: 'The nine certified adults, who had been running the town since Monday, have asked to stop. The bins had gone well. {a} has withdrawn the exam. {b} was made to say sorry to a boy called Simon, and has written it out neatly.', g: 'nine children ran the town until they were bored, and {b} had to apologise to one' },
    law: ['no resident may be marked out of ten', 'grading a neighbour'],
  },
  {
    who: ['theo', 'romantic', 'cheerful', 'fern'], what: 'the hugging scheme', place: 'square', section: 'Society',
    start: { h: 'Hugs to Be Available Between Two and Four', b: '{a} will be giving hugs in the square between two and four on weekdays. {b} was the first in the queue, having thought it was for stamps. It was described as firm.', g: '{a} offered hugs in the square, and {b} received one by mistake' },
    mid: { h: 'Hug Enters Second Hour', b: 'A hug between {a} and {b} that began at ten past two was still in progress when the shops shut. Each is waiting for the other to pat. A crowd gathered, and later a second one, with sandwiches.', g: '{a} and {b} were unable to end a hug' },
    end: { h: 'Hugging Withdrawn; Nodding to Resume', b: 'The hugging scheme has closed. {a} has a shoulder. {b} has moved the furniture in {b.their} house so as to face the door. The town has gone back to nodding, and people say that they mean it more.', g: 'the hugging scheme ended, and {b} rearranged the furniture to face the door' },
    law: ['affection may not exceed four seconds', 'prolonged affection'],
  },
  {
    who: ['oswald', 'cuthbert', 'secretive', 'dramatic'], what: 'the Roman remains', place: 'allotments', section: 'Arts',
    start: { h: 'Roman Villa Found Under {b}’s Beans', b: '{a} believes that there is a Roman villa beneath {b}’s allotment, having found a tile. {a.They} {a.has} put a rope around the beans. {b} may visit them between ten and four, for £1.', g: '{a} declared {b}’s bean patch a Roman villa' },
    mid: { h: 'Emperor’s Bathroom Uncovered', b: 'Digging at {b}’s allotment has reached what {a} says is an emperor’s bathroom. There is a tap. {b} remembers putting it in, but has been asked not to speak to the press, and to stop calling it “the tap”.', g: '{a} uncovered an emperor’s bathroom that {b} remembered installing' },
    end: { h: 'Villa Dated to 1987', b: 'The Roman villa has been dated to 1987 by {b}, who built it as a shed. {a} says that this makes it a very late one. The beans have been put back in what is believed to be the original order.', g: 'the Roman villa was found to be a shed {b} had built in 1987' },
    law: ['ruins must be older than the person who built them', 'keeping a recent ruin'], ad: 'FOR SALE: Emperor’s tap. Drips. {b}.',
  },
  {
    who: ['lionel', 'gullible', 'cheerful', 'josie'], what: 'the opposite day', place: 'square', section: 'Society',
    start: { h: 'Opposite Day Declared, or Not', b: '{a} has declared Thursday to be Opposite Day, on which everybody should do the reverse of what they normally would. {b} has said that {b.they} will not be joining in. It is not known how to take this.', g: '{a} declared an Opposite Day, and {b} said that {b.they} would not take part' },
    mid: { h: 'Opposite Day Cannot Be Ended', b: 'Opposite Day has entered its third day, as every announcement by {a} that it is over has been understood to mean that it is not. {b} has been thanked for something {b.they} did in March, and has gone to bed worried.', g: '{a} was unable to announce the end of Opposite Day' },
    end: { h: 'Opposite Day Extended; Town Relieved', b: 'By announcing that it would go on for ever, {a} has brought Opposite Day to an end. Several people had been polite to {b}, and it has taken some time to go round and take it back.', g: 'Opposite Day ended, and everybody took back what they had said to {b}' },
    law: ['words shall mean what they usually do', 'meaning the opposite'],
  },
  {
    who: ['agnes', 'moira', 'petty', 'competitive'], what: 'the sample day', place: 'oddys', section: 'Business',
    start: { h: 'Shop to Offer Free Samples of Everything', b: '{a} is to let customers sample anything in the shop before buying. {b} arrived early, with a napkin tucked in. By ten {b.they} had tried four cheeses, a candle and part of a mop.', g: '{a} offered free samples of everything, and {b} ate a candle' },
    mid: { h: 'Shop Sampled in Full', b: 'There is nothing left to buy in the shop, as all of it has been sampled. {a} is standing behind an empty counter. {b} came back in the afternoon and said that {b.they} would leave it, thank you.', g: '{b} and others sampled {a}’s entire stock' },
    end: { h: 'Customers Return Samples', b: 'Following an appeal by {a}, most of the samples have been brought back. They have been put on one plate. {b} returned a candle and asked for it to be noted that {b.they} had not enjoyed it.', g: 'the samples were returned to {a} on one plate, {b}’s candle among them' },
    law: ['a taste may not exceed a mouthful', 'tasting at length'],
  },
  {
    who: ['imogen', 'vernon', 'nosy', 'pedantic', 'gwendolyn'], what: 'the census', place: 'hall', section: 'Council',
    start: { h: 'Unofficial Census Asks Personal Questions', b: '{a} is carrying out a census of the town, which nobody has requested. Question nine is “and are you happy?”. {b} took the form away on Monday and has asked for more paper.', g: '{a} held an unofficial census asking {b} and others whether they were happy' },
    mid: { h: 'Census Form Returned With Appendix', b: '{b} has returned {b.their} census form with a hundred and twelve additional pages, most of them on question nine. {a} has read as far as 1983. {a.They} came out for air at teatime and hugged a postbox.', g: '{b} answered question nine of {a}’s census in 112 pages' },
    end: { h: 'Census Finds Town Contains Several People', b: 'The results of the census are out. There are fifty of us, eleven of whom are happy, thirty “fine”, eight “fine”, underlined, and {b}. {a} has recommended that nobody ask again until 2036.', g: 'the census gave {b} a category of {b.their} own' },
    law: ['nobody may be asked how they are without warning', 'asking how somebody is'],
  },
  {
    who: ['kenji', 'yusuf', 'petra', 'stubborn', 'schemer'], what: 'the mechanical waiter', place: 'tearoom', section: 'Enterprise',
    start: { h: 'Mechanical Waiter Starts Work', b: '{a} has built a mechanical waiter for the tea room from a lawnmower and a coat. It says “very good” and goes in a straight line. {b} ordered a scone, and it was very good, and it went through {b.their} table.', g: '{a} built a mechanical waiter, which went through {b}’s table' },
    mid: { h: 'Machine Given Tip, Changes', b: 'Since {b} gave it 20p on Wednesday, the mechanical waiter made by {a} has slowed down, begun sighing, and been found behind the building. {a} says that this should not be possible, and that it had asked {a.them} for Friday off.', g: '{b} tipped {a}’s mechanical waiter, and it became difficult' },
    end: { h: 'Mechanical Waiter Leaves to Travel', b: 'The mechanical waiter was last seen on the coast road at four miles an hour. It left a note, which was a bill, addressed to {b}. {a} has kept its coat on the hook in case.', g: '{a}’s mechanical waiter left town and sent {b} the bill' },
    law: ['machines may not form opinions on duty', 'keeping an opinionated machine'],
  },
  {
    who: ['ursula', 'prudence', 'dramatic', 'competitive', 'proud'], what: 'the nativity in the wrong month', place: 'church', section: 'Arts',
    start: { h: 'Nativity Moved to Avoid Rush', b: '{a} is to stage the nativity now, in order to be first. {b} is the innkeeper and has been told that {b.they} {b.has} no room. {b} has a spare room, and says that it seems a shame.', g: '{a} staged an early nativity with {b} as the innkeeper' },
    mid: { h: 'Innkeeper Finds Room', b: 'At last night’s rehearsal {b}, as the innkeeper, let them in. There was hot water and a cot. {a} stopped the scene and explained the story. {b} said that {b.they} had heard it before and had always felt bad.', g: '{b}, as the innkeeper, found that there was room after all' },
    end: { h: 'Holy Family “Very Comfortable, Thank You”', b: 'The early nativity had to be ended after twenty minutes, since everyone was at the inn and nobody would come out. The shepherds had a pie. {a} played all three kings to an empty stable, and {b} has had a nice card.', g: 'the nativity ended early because everybody was enjoying {b}’s inn' },
    law: ['seasonal goodwill must be in season', 'premature goodwill'],
  },
  {
    who: ['hamish', 'walter', 'stubborn', 'gareth', 'bart'], what: 'the longest sit', place: 'square', section: 'Sport',
    start: { h: 'Resident Glued to Chair in Protest, Protest to Follow', b: '{a} has glued {a.themself} to a chair in the square as a protest, and will decide what about when something comes up. {b}, whose chair it is, has been asked to be patient.', g: '{a} glued {a.themself} to {b}’s chair in protest at something to be decided' },
    mid: { h: 'Protester Seeks Cause', b: '{a}, who has been glued to a chair since the start of the week, is taking suggestions. So far {a.they} {a.has} been against bins, for bins, and briefly against {b}, who had come to ask about the chair.', g: '{a}, still glued to the chair, briefly protested against {b}' },
    end: { h: 'Protest Ends in Trousers', b: '{a} has left the protest, though not all of {a.their} clothing did. {a.They} went home behind a tray. {b} has the chair back, and says that it now has a view on things.', g: '{a} was freed from {b}’s chair at the cost of a pair of trousers' },
    law: ['protests must have a subject', 'protesting in general'],
  },
  {
    who: ['lucinda', 'proud', 'magnus', 'hollis', 'secretive'], what: 'the cloud', place: 'farm', section: 'Nature',
    start: { h: '{a.role} Claims Ownership of Cloud', b: '{a} has laid claim to a cloud, on the grounds that {a.they} saw it first. It is a medium one. {b} says that it was over {b.their} house at the time, and that {b.they} had been thinking of doing something with it.', g: '{a} claimed ownership of a cloud that was over {b}’s house' },
    mid: { h: 'Cloud Rains on Wrong Person', b: 'The cloud belonging to {a} rained on {b} for ten minutes on Wednesday, and {b} is holding {a} responsible. {a} says that it has never done that before, and that {b} must have looked at it.', g: '{a}’s cloud rained on {b}' },
    end: { h: 'Owner Follows Cloud Out of Town', b: '{a} was last night brought home from beyond Upper Wickling, where {a.they} had gone after {a.their} cloud, calling to it. It had mixed with others. {b} has sent round an umbrella, with a bow on it.', g: '{a} followed the cloud out of town and lost it, and {b} sent an umbrella' },
    law: ['clouds must be kept moving', 'loitering with a cloud'],
  },
]
