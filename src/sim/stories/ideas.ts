import type { Resident, Section, Trait } from '../types.ts'
import type { Starter, World } from '../world.ts'
import { MORE_IDEAS } from './ideas2.ts'

interface Step { h: string; b: string; g: string }
export interface Idea {
  /** Traits or resident ids that suit it. */
  who: (Trait | string)[]
  what: string
  place: string
  section?: Section
  start: Step
  mid: Step
  end: Step
  law?: [law: string, breach: string]
  ad?: string
}

/** {a} has the idea. {b} is nearby, unfortunately. */
const FIRST_IDEAS: Idea[] = [
  {
    who: ['schemer', 'proud'], what: 'the canal', place: 'square', section: 'Enterprise',
    start: { h: '{a.role} Announces Canal', b: '{a} has announced plans for a canal running from the square to “wherever makes sense”. No water source has been identified. Asked about this, {a} said that critics had also doubted Venice, and that {a.they} had not looked into how that ended.', g: '{a} announced a canal' },
    mid: { h: 'Canal Reaches Eleven Feet', b: 'The canal proposed by {a} is now eleven feet long and contains {b}, who had been walking home. {b} described the canal as “mostly a hole, but with ambition”. Work is expected to continue around {b.them}.', g: '{b} fell into the canal, which was eleven feet long at the time' },
    end: { h: 'Canal Closed to Shipping', b: 'The canal has been filled in after nine days, during which it carried one vessel, a tray. {a} blamed the tray. The soil removed no longer fits back in the hole, and the remainder has been leaned against {b}’s house.', g: 'the canal was filled in, and the leftover soil was leaned against {b}’s house' },
    law: ['no waterway may be opened without water', 'maintaining a dry waterway'],
  },
  {
    who: ['schemer', 'rupert', 'vain'], what: 'the subscription bench', place: 'square', section: 'Enterprise',
    start: { h: 'Public Bench to Move to Subscription Model', b: '{a} has introduced a monthly subscription for the bench in the square. The basic tier permits perching. Leaning back is a premium feature. {a} does not own the bench, but said ownership was “an old way of thinking about benches”.', g: '{a} began charging a subscription for the public bench' },
    mid: { h: 'Bench User Unable to Cancel', b: '{b} has been sitting on the bench in the square since Tuesday morning after finding that the subscription can be cancelled only by standing up, for which there is a fee. {b.Their} meals are being brought by friends.', g: '{b} was unable to cancel {b.their} bench subscription and remained seated' },
    end: { h: 'Bench Service Ends; Users Advised to Stand', b: 'The bench subscription has closed with a loss of £14. {a} thanked {a.their} four subscribers and confirmed that one of them, {b}, remains entitled to eleven months of sitting, which will be honoured on a wall.', g: 'the bench subscription collapsed, leaving {b} eleven months of sitting in credit' },
    law: ['sitting shall be free at the point of use', 'charging for a sit'], ad: 'TO LET: Eleven months’ sitting, on a wall. Would suit patient person. {b}.',
  },
  {
    who: ['competitive', 'proud'], what: 'the attempt at the world’s largest scone', place: 'bakery', section: 'Enterprise',
    start: { h: 'Record Scone Attempted', b: '{a} is to attempt the world’s largest scone. The current record is not known, and {a} has declined to look it up, saying it would only put {a.them} off. {b} has lent a door to bake it on.', g: '{a} set out to bake the world’s largest scone on a door belonging to {b}' },
    mid: { h: 'Scone Will Not Leave Building', b: 'The record scone baked by {a} is complete and is four inches wider than any exit. Engineers have been consulted, in the sense that {b} came and looked at it. A decision between the scone and the wall is expected by the weekend.', g: '{a}’s record scone was found to be wider than the building’s exits' },
    end: { h: 'Wall Loses to Scone', b: 'A section of wall has been removed to release the scone, which then would not fit through the gate. It has been classified as an outbuilding. {b} has asked for {b.their} door back and been advised that it is now “structural”.', g: 'a wall was removed to free the scone, and {b}’s door was declared structural' },
    law: ['no baked item may exceed the width of the room it is in', 'over-baking'],
  },
  {
    who: ['anxious', 'colin', 'pedantic'], what: 'the one-way pavement', place: 'square', section: 'Town',
    start: { h: 'Pavement to Become One-Way', b: '{a} has made the pavement outside the shops one-way, following what {a.they} called “a series of near conversations”. Residents wishing to go back will need to go all the way round. {a} estimates that this takes four hours, or five with shopping.', g: '{a} made the pavement one-way' },
    mid: { h: 'Shopper Completes Second Lap', b: '{b} has passed the post office for the second time since the pavement became one-way and is understood to be in good spirits. {b.They} had gone out for a stamp. Supporters lined part of the route.', g: '{b} went out for a stamp and was made to walk around the entire town twice' },
    end: { h: 'Pavement Reopens in Both Directions', b: 'The one-way pavement has been abandoned after {a} forgot {a.their} own umbrella and could not legally go back for it. It then rained. {a} described the scheme as a success that had been let down by geography.', g: 'the one-way pavement was abandoned because {a} could not go back for {a.their} umbrella' },
    law: ['pedestrians must indicate before turning', 'turning without indicating'],
  },
  {
    who: ['kind', 'gullible', 'cheerful'], what: 'the pigeon post', place: 'post', section: 'Enterprise',
    start: { h: 'Rival Postal Service Launched With Pigeons', b: '{a} has launched a postal service using pigeons. {a.They} said the birds were faster than the existing post and had fewer opinions. The pigeons are untrained, but {a} has spoken to them.', g: '{a} founded a pigeon post' },
    mid: { h: 'Pigeons Deliver Everything to {b.last}', b: 'All forty-one letters entrusted to the pigeon post have been delivered to {b}, who feeds pigeons. {b} has begun answering them. Two residents report that the advice was good.', g: 'the pigeon post delivered every letter in town to {b}, who began answering them' },
    end: { h: 'Pigeons Leave With Remaining Post', b: 'The pigeon post has closed after the entire workforce left for the coast, taking a parcel. The parcel belonged to {b} and contained a clock. {a} said that the pigeons had “taken time off”, and was asked to leave the post office.', g: 'the pigeons left for the coast with {b}’s clock' },
    law: ['birds may not be employed without a reference', 'employing an unreferenced bird'], ad: 'LOST: Clock, last seen heading south at about two hundred feet. {b}.',
  },
  {
    who: ['gullible', 'schemer', 'nosy'], what: 'the treasure map', place: 'allotments',
    start: { h: 'Treasure Map Found in Library Book', b: '{a} has found a treasure map in a library book and intends to act on it. The map shows a cross, a tree and the words “return by the 14th”. {b}, whose allotment has a tree, has asked to see it, and has been refused on grounds of secrecy.', g: '{a} found a treasure map which appeared to show {b}’s allotment' },
    mid: { h: 'Seventeen Holes Appear in Allotment', b: '{b} arrived at {b.their} allotment to find seventeen holes, neatly dug and numbered. {a} has denied responsibility while wearing the boots. The holes are to be left open in case of a second opinion.', g: '{a} dug seventeen numbered holes in {b}’s allotment' },
    end: { h: 'Treasure Confirmed as Bus Timetable', b: 'The treasure sought by {a} has been located and is a tin containing the bus timetable for 1994. It was presented to Hamish Boyle, who had to sit down. {b} has kept the holes, and is reported to be growing fond of the ninth.', g: 'the treasure turned out to be a 1994 bus timetable, and {b} kept the holes' },
    law: ['holes must be numbered from the left', 'digging an unnumbered hole'],
  },
  {
    who: ['vain', 'dramatic', 'proud'], what: 'the autobiography', place: 'library', section: 'Arts',
    start: { h: '{a.role} to Publish Memoirs', b: '{a} has completed {a.their} memoirs, which run to 900 pages and reach the age of six. {a.They} said that the work was honest and that several people would be hearing from {a.them}. {b} has asked whether {b.they} {b.is} in it.', g: '{a} completed 900 pages of memoirs, reaching the age of six' },
    mid: { h: 'Memoirs Name Local {b.role}', b: 'An early copy of the memoirs of {a} describes {b} as “a sort of draught”. {b} has read the passage aloud in several shops to establish whether it is an insult. Opinion was divided until {b.they} came to page 340.', g: '{a}’s memoirs described {b} as “a sort of draught”' },
    end: { h: 'Memoirs Sell One Copy, Twice', b: 'The memoirs of {a} have sold a single copy, which was returned and sold again. The library has declined a donation of the rest on the grounds that it has a floor. {b} is using volume three to keep a door from closing.', g: '{a}’s memoirs sold one copy, and {b} used volume three as a doorstop' },
    law: ['no resident may be described in print as weather', 'describing a neighbour as weather'], ad: 'BOOKS: 199 copies, one careful author. Would insulate a loft. {a}.',
  },
  {
    who: ['anxious', 'secretive', 'vernon'], what: 'the neighbourhood watch', place: 'square', section: 'Constabulary',
    start: { h: 'Neighbourhood Watch Formed to Watch Neighbour', b: '{a} has established a neighbourhood watch. At present it is watching {b}, as {b.they} {b.was} nearest. Volunteers have been asked to bring a flask and an open mind, but mainly the flask.', g: '{a} formed a neighbourhood watch and pointed it at {b}' },
    mid: { h: 'Watch Report Runs to Forty Pages', b: 'The neighbourhood watch led by {a} has issued its first report on {b}. It finds that {b.they} went to bed at ten, got up for a biscuit, and “knew what {b.they} {b.was} doing”. Copies are available from the library, under Drama.', g: 'the neighbourhood watch published forty pages about {b} getting a biscuit' },
    end: { h: 'Neighbourhood Watch Finds Itself Suspicious', b: 'The neighbourhood watch has been wound up after reporting a figure who hid in a hedge outside {b}’s house each night with a flask. The figure was {a}. {a} has accepted a caution from {a.themself}.', g: 'the neighbourhood watch exposed {a} as the figure hiding in {b}’s hedge' },
    law: ['hedges may be occupied only by their owners', 'being in a hedge'],
  },
  {
    who: ['fern', 'gullible', 'cheerful'], what: 'the silent disco', place: 'pub', section: 'Society',
    start: { h: 'Silent Disco Planned; Headphones Not Included', b: '{a} is to hold a silent disco. There will be no headphones, as these were found to be expensive, and so no music. {a} described the format as “very pure” and is charging £3.', g: '{a} organised a silent disco with no headphones' },
    mid: { h: 'Forty Attend Standing in Dark Room', b: 'About forty people attended the silent disco held by {a}, and stood in the dark for two hours. Several called it the best evening in years. {b} asked for a request and was asked to leave.', g: '{b} was ejected from a silent disco for making a request' },
    end: { h: 'Silent Disco Shut Down Over Noise', b: 'The silent disco has been closed following a noise complaint from {b}, who said {b.they} could hear people not talking. {a} has offered to hold it more quietly. Nobody has been able to establish what this would involve.', g: '{b} had the silent disco closed for noise' },
    law: ['silence must end by eleven o’clock', 'being quiet after hours'],
  },
  {
    who: ['competitive', 'stubborn', 'petra'], what: 'the backwards walking', place: 'square', section: 'Sport',
    start: { h: '{a.role} to Walk Backwards for Charity', b: '{a} will walk backwards everywhere until {a.they} {a.has} raised £100. The charity has not been chosen, as {a.they} {a.is} concentrating. {b} has agreed to walk in front, or behind, depending on how it is looked at.', g: '{a} began walking backwards for an unnamed charity' },
    mid: { h: 'Backwards Walk Enters Shop, Then Different Shop', b: 'The sponsored backwards walk by {a} has so far passed through a greengrocery display, a christening and {b}, who had been standing still. {a.They} apologised to all three in the wrong order.', g: '{a} walked backwards into a christening and then into {b}' },
    end: { h: 'Backwards Walker Overtaken by Own Dog', b: '{a} has ended {a.their} backwards walk £92 short, having found that {a.they} could no longer stop going backwards in conversation. The £8 raised will go to {b} for the shin.', g: '{a} gave up walking backwards and gave the £8 raised to {b}, for the shin' },
    law: ['residents must face the way they are going', 'proceeding in reverse'],
  },
  {
    who: ['schemer', 'rupert', 'barnaby', 'cheerful'], what: 'the airport', place: 'farm', section: 'Enterprise',
    start: { h: 'Airport Proposed for Lower Field', b: '{a} has unveiled plans for an international airport in the lower field. It will have one runway, one gate and one cow, which was there first. {b} has been appointed Head of Security on account of owning a torch.', g: '{a} announced an airport and made {b} Head of Security' },
    mid: { h: 'Airport Opens; First Delays Reported', b: 'The airport opened at nine and by ten had delays. {a} said this showed it was a proper one. Passengers without tickets, flights or a destination were kept in a gazebo by {b}, who confiscated a yoghurt.', g: 'the airport opened, and {b} confiscated a yoghurt' },
    end: { h: 'Airport Closes, Citing Lack of Aeroplanes', b: 'The airport has closed after eight days without an aeroplane. The duty-free shop did well. {a} is owed an apology by the aviation industry, {a.they} said, and {b} is still in the gazebo and will not let anyone out until {b.they} {b.is} stood down in writing.', g: 'the airport closed for want of aeroplanes, with {b} still guarding the gazebo' },
    law: ['no aircraft may be expected without notice', 'expecting an aircraft'], ad: 'FOR SALE: Windsock. One owner, who ran outside whenever it moved. {a}.',
  },
  {
    who: ['pedantic', 'nigel', 'winifred', 'leyla'], what: 'the queue reform', place: 'post', section: 'Town',
    start: { h: 'Queue Reform to Reward Need', b: '{a} has replaced the post office queue with a points system. Points are given for urgency, posture and distance travelled. {b}, who was at the front, is now ninth and has been told {b.they} can appeal by joining a different queue.', g: '{a} replaced the post office queue with a points system, moving {b} from first to ninth' },
    mid: { h: 'Queue Appeals Queue Now Longer Than Queue', b: 'The queue to appeal against queue positions has reached the church. {b} is at the front of it and says {b.they} {b.has} never been so close to anything. {a} is considering a third queue for overflow.', g: 'the queue to appeal the queue reached the church, with {b} at the front' },
    end: { h: 'Old Queue Restored by Force of Habit', b: 'Residents have gone back to standing behind one another. {a} watched from a doorway. {b}, returned to first place, was asked what {b.they} wanted and could not remember.', g: 'the old queue was restored, by which time {b} had forgotten what {b.they} wanted' },
    law: ['queues must be straight and in good heart', 'slouching in a queue'],
  },
  {
    who: ['kind', 'romantic', 'clementine', 'cheerful'], what: 'the compliment box', place: 'tearoom', section: 'Society',
    start: { h: 'Compliment Box Installed', b: '{a} has put up a box in the tea room into which residents may post anonymous compliments. {a.They} said the town needed kindness. {b} asked whether the compliments had to be about somebody, and was told yes.', g: '{a} installed an anonymous compliment box' },
    mid: { h: 'Compliment Box Opened, Regretted', b: 'The compliment box has been opened and its contents read out by {a}. Of thirty entries, one praised a chair, and the rest began with the words “at least”. {b} received “at least you can tell when {b} has left”.', g: '{b} was complimented anonymously with the words “at least you can tell when {b.they} {b.has} left”' },
    end: { h: 'Compliment Handwriting Analysed', b: 'The compliment box has been removed after {b} compared the handwriting on all thirty entries with the visitors’ book. {b.They} {b.is} now not speaking to eleven people. {a} has apologised for the kindness and said there would be no more of it.', g: '{b} matched the handwriting in the compliment box and stopped speaking to eleven people' },
    law: ['compliments must be signed', 'anonymous praise'],
  },
  {
    who: ['stubborn', 'gloomy', 'bart'], what: 'the independence of a shed', place: 'allotments', section: 'Council',
    start: { h: 'Shed Declares Independence', b: '{a} has declared {a.their} shed an independent state, after a disagreement about a bin. It has a flag, a stamp and a population of one. {b} was refused entry on Monday for holding the wrong sort of passport, which is to say one.', g: '{a} declared {a.their} shed independent' },
    mid: { h: 'Shed Closes Border at Lunchtime', b: 'The independent shed governed by {a} has imposed a tariff on {b}’s rake, which was leaning on it. Talks were held through the window. Both sides called them frank. The rake remains abroad.', g: 'the independent shed impounded {b}’s rake' },
    end: { h: 'Shed Rejoins Town After Coup', b: 'The independent shed has rejoined the town after {a} was locked out of it by the wind and lost power. The interim government, a spade, offered no resistance. {b}’s rake was repatriated with full honours and a slight bend.', g: 'the shed fell to the wind, and {b}’s rake was repatriated bent' },
    law: ['no outbuilding may hold foreign relations', 'conducting diplomacy from a shed'],
  },
  {
    who: ['hollis', 'nadia', 'josie', 'kind'], what: 'the snail racing', place: 'square', section: 'Sport',
    start: { h: 'Snail Racing Returns to Square', b: '{a} has revived snail racing, last held here in 1961. That race is technically still being run, and {a} has agreed to go round it. {b} has entered a snail called Kevin and has been seen talking to it firmly.', g: '{a} revived snail racing, and {b} entered a snail called Kevin' },
    mid: { h: 'Leading Snail Tests Positive for Lettuce', b: 'Kevin, the snail trained by {b}, has been suspended after traces of lettuce were found on its person. {b} said that everyone was doing it. {a} has called for calm and for the other snails to keep going.', g: '{b}’s snail was suspended for lettuce' },
    end: { h: 'Snail Race Won by Stone', b: 'After six days the snail race has been awarded to an entrant later identified as a stone. {a} said that it had run a consistent race. An appeal by {b} was rejected on the grounds that the stone had wanted it more.', g: 'the snail race was won by a stone, over {b}’s objections' },
    law: ['all racing snails must be declared at the boundary', 'possession of a fast snail'],
  },
  {
    who: ['nosy', 'dramatic', 'odette', 'rosalind'], what: 'the guided ghost tour', place: 'church', section: 'Enterprise',
    start: { h: 'Ghost Tour to Visit Unhaunted Buildings', b: '{a} is to lead ghost tours of the town, which has no ghosts. {a.They} said that visitors would be shown where ghosts could go. {b}’s house is the third stop. {b} learned of this from this newspaper, just now.', g: '{a} launched a ghost tour that included {b}’s house' },
    mid: { h: 'Resident Mistaken for Own Ghost', b: 'A party on the ghost tour led by {a} screamed for some time on seeing {b} at {b.their} window in a nightshirt. {b} also screamed. Reviews have been excellent, and {b} has been asked to do it again at eight and half past nine.', g: '{b} was mistaken for a ghost in {b.their} own window' },
    end: { h: 'Ghost Asks for Wages', b: 'The ghost tour has ended in a pay dispute. {b}, whose haunting had become the main attraction, asked for £5 a night and a chair. {a} refused, and {b} withdrew {b.their} moaning. The final tour was shown a cupboard.', g: '{b} went on strike as a ghost' },
    law: ['the living may not haunt for profit', 'unlicensed haunting'], ad: 'SITUATION WANTED: Ghost. Experienced. Own nightshirt. {b}.',
  },
  {
    who: ['pedantic', 'colin', 'gareth', 'anxious'], what: 'the emergency drill', place: 'hall', section: 'Town',
    start: { h: 'Town to Rehearse Emergency; Emergency Not Specified', b: '{a} is to hold a full emergency drill. {a.They} will not say what the emergency is, as in a real one nobody would. Residents should bring a blanket and assemble somewhere sensible. {b} has asked where that is.', g: '{a} announced an emergency drill without saying what the emergency was' },
    mid: { h: 'Drill Conducted Without Informing Drill Leader', b: 'The emergency drill took place this morning while {a} was in the bath. {a.They} saw the whole town running past in blankets and drew {a.their} own conclusions. {a.They} {a.was} found at noon in a neighbouring county, warning people.', g: '{a} mistook {a.their} own emergency drill for an emergency and fled the county' },
    end: { h: 'Drill Declared Success; {b.last} Still Missing', b: 'The emergency drill has been scored seven out of ten. The points were lost over {b}, who assembled somewhere so sensible that nobody has found {b.them}. A note has been left out, and some soup.', g: '{b} assembled somewhere so sensible during the drill that nobody could find {b.them}' },
    law: ['panic must be orderly and to the left', 'panicking on the right'],
  },
  {
    who: ['theo', 'ursula', 'dramatic', 'competitive'], what: 'the town anthem', place: 'theatre', section: 'Arts',
    start: { h: 'Town to Have Anthem', b: '{a} has written an anthem for the town. It has eleven verses, nine of which are about drainage. Residents are asked to stand for it, and are advised to sit first. {b} is mentioned in verse six, near a culvert.', g: '{a} wrote a town anthem that mentioned {b} near a culvert' },
    mid: { h: 'Anthem Performed; Three Sit Down', b: 'The first performance of the anthem by {a} lasted thirty-four minutes. {b} walked out during verse six and had to walk back in for verse nine, when {b.they} {b.is} mentioned again. The final note was held until the hall was needed for badminton.', g: '{b} walked out of the town anthem during the verse about {b.them}' },
    end: { h: 'Anthem Belongs to Biscuit Firm', b: 'The town anthem has been withdrawn after it was found to have the same tune as an advertisement for biscuits. {a} said that great minds had always overlapped. {b} is said to be humming it, bitterly.', g: 'the town anthem was found to be an advertisement for biscuits' },
    law: ['songs about residents must rhyme', 'singing an unrhymed neighbour'],
  },
  {
    who: ['tobias', 'sylvia', 'pedantic', 'secretive'], what: 'the honesty library', place: 'library', section: 'Town',
    start: { h: 'Library Fines Replaced With Guilt', b: '{a} has persuaded the library to abolish fines and to look disappointed instead. A photograph of a disappointed face will be sent to late borrowers. {b}, who sat for the photograph, had thought it was for a passport.', g: '{a} replaced library fines with a photograph of {b} looking disappointed' },
    mid: { h: 'Disappointed Face Proves Effective', b: 'Some 212 overdue books have been returned since {b}’s disappointed face was sent out, including four that were not from this library. {b} reports that strangers have begun apologising to {b.them} in shops, and that it is hard to stop once started.', g: 'the photograph of {b} looking disappointed brought back 212 overdue books' },
    end: { h: 'Face Withdrawn After Borrowers Seek Comfort', b: 'The library has gone back to fines. The photograph of {b} had been found to upset people who had done nothing wrong, among them {a}, who returned a book {a.they} had written. The last copy is being kept in a drawer, face down.', g: 'the photograph of {b} was withdrawn for upsetting the innocent' },
    law: ['disappointment must be proportionate', 'excessive disappointment'],
  },
  {
    who: ['yusuf', 'petra', 'desmond', 'stubborn'], what: 'the automatic door', place: 'oddys', section: 'Business',
    start: { h: 'Shop to Have Automatic Door', b: '{a} has fitted Oddy’s Stores with an automatic door, using parts from a tractor. It opens when it senses a person, and closes when it has made up its mind about them. {b} was the first through, and most of {b.their} coat was second.', g: '{a} built an automatic door from tractor parts, and it kept most of {b}’s coat' },
    mid: { h: 'Automatic Door Admits Some, Not Others', b: 'The door built by {a} now refuses to open for {b}, who has tried three hats. It opens readily for Rev. Halloway and for a dog. {a} insists that a door cannot dislike a person, but was not willing to say so in front of it.', g: 'the automatic door refused to open for {b}, in any hat' },
    end: { h: 'Door Removed; Thought to Be Relieved', b: 'The automatic door has been taken out after it closed on Friday and would not discuss it. Six customers were inside, and have since formed a walking group. {b} attended the removal and is said to have waved.', g: 'the automatic door was removed after shutting six people in, and {b} came to wave' },
    law: ['doors must treat all residents alike', 'keeping a judgmental door'], ad: 'FOR SALE: Door. Will need to meet you first. {a}.',
  },
  {
    who: ['moira', 'beryl', 'lionel', 'proud'], what: 'the tasting menu', place: 'pub', section: 'Business',
    start: { h: 'Fourteen-Course Menu Introduced', b: '{a} has introduced a fourteen-course tasting menu. The courses are small and include “a memory of peas”. {b} booked a table for the anniversary of something and has asked whether there will be food as well.', g: '{a} launched a fourteen-course tasting menu including “a memory of peas”' },
    mid: { h: 'Diner Leaves After Course Nine, Returns With Sandwich', b: '{b} walked out of the tasting menu offered by {a} after course nine, which was a warm spoon. {b.They} came back with a sandwich. Other diners are said to have watched it with their whole faces.', g: '{b} walked out of the tasting menu at the warm spoon and came back with a sandwich' },
    end: { h: 'Tasting Menu Replaced by Pie', b: 'The tasting menu has been withdrawn and replaced by pie. {a} said the town had not been ready. {b} said that {b.they} had been ready since about course two. The memory of peas is still being removed from the carpet.', g: 'the tasting menu was replaced by pie, to {b}’s relief' },
    law: ['a course must be visible from the chair', 'serving an invisible course'],
  },
  {
    who: ['vain', 'ines', 'fern', 'lucinda'], what: 'the calendar', place: 'salon', section: 'Society',
    start: { h: 'Charity Calendar Seeks Tasteful Residents', b: '{a} is producing a charity calendar of residents standing beside their favourite tools. {b} has been given February, and has asked what {b.they} did. {a} said that somebody had to have it.', g: '{a} gave {b} February in the charity calendar' },
    mid: { h: 'Calendar Printed With Thirteen Months', b: 'The charity calendar has come back from the printer with thirteen months, the last of which is {b} again. {a} has suggested the town simply use it. The clerk is looking into whether this would affect rent.', g: 'the charity calendar was printed with a thirteenth month, which was also {b}' },
    end: { h: 'Calendar Recalled; Several Birthdays Affected', b: 'The charity calendar has been recalled after eleven people attended the dentist on a day that does not exist. {a} raised £30 and spent £45. {b} has asked to keep both of {b.their} months.', g: 'the calendar was recalled after eleven people kept appointments on a day that did not exist' },
    law: ['there may be no new months without consultation', 'being early for a month that is not real'],
  },
  {
    who: ['schemer', 'gullible', 'imogen', 'agnes', 'barnaby'], what: 'the local currency', place: 'bank', section: 'Business',
    start: { h: 'Town to Have Own Currency', b: '{a} has introduced a local currency, the Wick, which is backed by turnips. One Wick is worth one turnip or, in the winter, half. {b} has exchanged {b.their} savings and says that {b.they} {b.has} never felt so financially involved.', g: '{a} launched a currency backed by turnips, and {b} put {b.their} savings into it' },
    mid: { h: 'Run on Turnips', b: 'The Wick lost a third of its value today after someone ate the reserves. {a} has denied that there is a crisis and has denied it to a queue. {b}, who holds four hundred Wicks, was seen looking at a turnip for a long time.', g: 'the turnip currency crashed after someone ate the reserves' },
    end: { h: 'Wick Withdrawn; Soup Served', b: 'The local currency has been wound up and its remaining assets made into soup. {b} received nine bowls, or four pence in the pound. {a} has said that all investments can go down as well as up, and in this case down again.', g: 'the turnip currency was wound up and {b} was repaid in soup' },
    law: ['no vegetable may be used as money', 'paying by vegetable'], ad: 'WILL EXCHANGE: 400 Wicks for anything. Anything. {b}.',
  },
  {
    who: ['walter', 'imogen', 'stubborn', 'oswald'], what: 'the telescope', place: 'square', section: 'Nature',
    start: { h: 'New Planet Discovered by {a.role}', b: '{a} has discovered a planet. It is small, white and appears each evening above the garage at the same height as a lamp. {a} has named it after {a.themself}. {b} has written in to say that it is {b.their} lamp.', g: '{a} discovered a planet, which {b} believed to be {b.their} lamp' },
    mid: { h: 'Planet Switched Off at Half Past Ten', b: 'The planet discovered by {a} went dark last night at the moment {b} went to bed. {a} has called this an eclipse, and has asked {b} to stay up later in the interests of science. {b} has asked science to put that in writing.', g: 'the new planet went out when {b} went to bed' },
    end: { h: 'Planet Reclassified as Lamp', b: 'After observations from a chair, the planet has been reclassified as a lamp. {a} says that this is what happened to Pluto. {b} has been receiving post addressed to the planet and has asked for it to stop, except for the seed catalogue.', g: 'the planet was reclassified as {b}’s lamp' },
    law: ['celestial bodies must be registered to a household', 'harbouring a planet'],
  },
  {
    who: ['cheerful', 'josie', 'competitive', 'gullible'], what: 'the hot-air balloon', place: 'farm', section: 'Enterprise',
    start: { h: 'Balloon Under Construction From Bedsheets', b: '{a} is building a hot-air balloon from bedsheets, a basket and what {a.they} called “the general principle”. The bedsheets were on {b}’s washing line. {b} has been offered a ride as compensation, and has offered {a} a word.', g: '{a} built a balloon out of bedsheets from {b}’s washing line' },
    mid: { h: 'Balloon Rises; Pilot Does Not', b: 'The bedsheet balloon made its first flight on schedule, without {a}, who was reading it the safety instructions. It was last seen over Upper Wickling with a flask on board. {b} was able to identify the pillowcases until about noon.', g: 'the balloon left without {a}, taking {b}’s pillowcases' },
    end: { h: 'Balloon Returned by Upper Wickling With Invoice', b: 'The balloon has been returned by the parish of Upper Wickling, folded, with an invoice for a greenhouse. {a} has passed the invoice to {b}, as the registered owner of the sheets. {b} has passed it back, with some force.', g: 'Upper Wickling returned the balloon with an invoice for a greenhouse, which {a} passed to {b}' },
    law: ['bedding may not leave the ground', 'launching linen'], ad: 'WANTED: Sheets, double. Must be heavier than air. {b}.',
  },
  {
    who: ['prudence', 'alastair', 'cheerful', 'kind'], what: 'the living funerals', place: 'undertaker', section: 'Society',
    start: { h: 'Funerals Offered in Advance', b: '{a} is offering funerals for people who have not died, so that they can enjoy them. {b} has booked the first, for Thursday, and has asked for no flowers, as {b.they} would like to see who brings them anyway.', g: '{a} began offering advance funerals, and {b} booked the first' },
    mid: { h: 'Funeral Goes Well Until Eulogy', b: 'The advance funeral of {b} was attended by thirty people and by {b}. It proceeded smoothly until the eulogy, when {b.they} stood up at the back to make corrections. Mourners described the deceased as “difficult, even now”.', g: '{b} interrupted {b.their} own advance funeral to correct the eulogy' },
    end: { h: 'Deceased Seeks Return of Bicycle', b: 'Advance funerals have been suspended after {b} found that several of {b.their} belongings had been shared out in good faith. A bicycle, two pans and a hedge have been traced so far. {a} pointed to a clause which refers to {b} throughout as “the late”.', g: '{b} had to ask for {b.their} belongings back after attending {b.their} own funeral' },
    law: ['the deceased must be deceased', 'attending as the deceased'],
  },
  {
    who: ['schemer', 'magnus', 'secretive', 'kenji'], what: 'the invisible sculpture', place: 'square', section: 'Arts',
    start: { h: 'Invisible Sculpture Unveiled', b: '{a} has unveiled an invisible sculpture in the square. It is eleven feet high and is said to concern loss. {b} walked through it on the way to the shops and has been told that the damage is considerable.', g: '{a} unveiled an invisible sculpture, and {b} walked through it' },
    mid: { h: 'Second Critic Injured by Sculpture', b: 'Visitors to the invisible sculpture by {a} have begun walking around it out of respect, which has caused a bottleneck. {b} claims to have hit {b.their} head on it. {a} was visibly moved, and has raised the price.', g: '{b} claimed to have hit {b.their} head on the invisible sculpture' },
    end: { h: 'Invisible Sculpture Reported Stolen', b: 'The invisible sculpture has been reported stolen. {a} noticed on arrival that it was not there, “and in a different way from usual”. {b} has been asked to turn out {b.their} pockets, and was not able to prove anything either way.', g: 'the invisible sculpture was reported stolen, and {b} was searched for it' },
    law: ['public art must be findable', 'installing art that is not there'],
  },
  {
    who: ['stanley', 'imogen', 'nosy', 'winifred'], what: 'the lost property auction', place: 'hall', section: 'Business',
    start: { h: 'Lost Property to Be Auctioned Back to Owners', b: '{a} is to auction the town’s lost property. Owners may bid for their own belongings but will not be given preference, as this would be unfair to the others. {b} has seen {b.their} umbrella in the catalogue, as Lot 12, “bleak”.', g: '{a} put {b}’s umbrella up for auction as Lot 12, “bleak”' },
    mid: { h: 'Bidding War Over Umbrella', b: 'Lot 12, the umbrella belonging to {b}, reached £31 at auction after {b} twice bid against {b.themself} out of nerves. It went to {a}, who said it had been a pleasure to see so much feeling in the room.', g: '{b} bid against {b.themself} for {b.their} own umbrella and lost it to {a}' },
    end: { h: 'Auctioneer Loses Proceeds', b: 'The proceeds of the lost property auction have been lost. {a} put them down for a moment. They will be included in the next auction, where {b} intends to bid.', g: 'the proceeds of the lost property auction were lost' },
    law: ['found items must be found by someone else', 'finding one’s own umbrella'],
  },
]

export const IDEAS: Idea[] = [...FIRST_IDEAS, ...MORE_IDEAS]

const PROMPTED = [
  'reopened old plans', 'said that lessons had been learned, though not which', 'has never heard of the previous attempt, and would not be told about it',
]

export function startIdea(w: World, a?: Resident, cause?: number): void {
  const fits = (i: Idea) => i.who.some(k => (a ? k === a.id || a.traits.includes(k as Trait) : true))
  const idea = w.pick('idea', IDEAS, i => !a || !IDEAS.some(fits) || fits(i))
  const again = w.uses('idea', IDEAS.indexOf(idea)) > 1
  const who = a ?? w.someone(r => (w.isBusy(r) ? 0 : idea.who.includes(r.id) ? 14 : idea.who.some(k => r.traits.includes(k as Trait)) ? 4 : 0.05))
  const b = w.someone(r => (w.isBusy(r) || r.partner === who.id ? 0.01 : w.feeling(r, who) < 0 ? 2 : 1), [who])
  w.book(12, who)
  const people = { a: who, b }
  const section = idea.section ?? 'Town'
  const extra = again ? ` It has been tried here before. {a} ${w.pick('prompted', PROMPTED)}.` : ''
  const e1 = w.emit({ kind: 'idea', section, place: idea.place, who: people, head: (again ? 'Again, ' : '') + idea.start.h, body: idea.start.b + extra, gist: idea.start.g, cause, weight: 5, fame: idea.what })
  w.later('idea', w.rng.int(2, 5), () => {
    const e2 = w.emit({ kind: 'idea', section, place: idea.place, who: people, head: idea.mid.h, body: idea.mid.b, gist: idea.mid.g, cause: e1, weight: 6, fame: idea.what })
    w.resent(b, who, e2, 22)
    w.later('idea', w.rng.int(2, 6), () => {
      const e3 = w.emit({ kind: 'ideaEnd', section, place: idea.place, who: people, head: idea.end.h, body: idea.end.b, gist: idea.end.g, cause: e2, weight: 7, fame: idea.what })
      w.resent(b, who, e3, 28)
      // Placed by whoever signs it, at most once a year.
      if (idea.ad && w.every('idea-ad:' + idea.what, 350)) w.classified(idea.ad.endsWith('{a}.') ? who : b, idea.ad, people, e3)
      if (idea.law && w.rng.chance(0.65)) {
        const by = w.has(b, 'kind') ? w.someone(w.like('pedantic', 'anxious'), [who]) : b
        w.motions.push({ law: idea.law[0], breach: idea.law[1], by: by.id, cause: e3.id })
      }
    })
  })
}

export const ideas: Starter[] = [{ name: 'idea', rest: 4, weight: () => 6, run: w => startIdea(w) }]
