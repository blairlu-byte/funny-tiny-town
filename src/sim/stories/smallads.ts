import type { Resident, TownEvent } from '../types.ts'
import type { World } from '../world.ts'
import { ADVERTS, FIXES } from './smallads2.ts'

/**
 * The small advertisements and the corrections. Each belongs to a resident and comes from something that happened:
 * `was` matches the headline of an event (or the gist, for small talk) and `cast` names its actors, in order.
 * Nothing here is stock, and there are no puns: see HUMOR.md.
 */
type Range = [number, number]
export interface Item {
  /** Who placed it, or who asked for the correction: a letter from the cast, or a resident's id. */
  by: string
  text: string
  /** For life stories. */
  g: string
  /** Printed under Corrections, in the newspaper's voice. */
  fix?: boolean
  gap?: Range
  /** In place of the writer's name. */
  sign?: string
}
export interface Exchange {
  was: RegExp
  cast: string
  /** {c} is somebody who had nothing to do with it: whoever likes {a} least, anybody at all, or a particular person. */
  c?: 'foe' | 'any' | string
  items: Item[]
  /** Between the first two people to write. */
  end?: 'friends' | 'sour'
  /** What came of it: headline, body, gist, place. */
  after?: [string, string, string, string]
  /** Something that stays in the town for good, and appears on the map. */
  leaves?: string
}

export const EXCHANGES: Exchange[] = [
  // ---- Answered by the wrong person ----
  {
    was: /^Goose Occupies Bus Shelter/, cast: 'a', c: 'hamish', leaves: 'sign',
    items: [
      { by: 'a', text: 'LOST: Sandwich, cheese, at the bus shelter. It is with the goose. Please do not approach it.', g: '{a} advertised for a sandwich that was with the goose' },
      { by: 'c', text: 'SANDWICH AT BUS SHELTER: I can see it from where I am standing. It has not been opened.', g: '{c} reported on {a}’s sandwich' },
      { by: 'a', text: 'SANDWICH: Thank you. Would everybody please go on keeping well back.', g: '{a} asked everybody to keep well back from a sandwich' },
    ],
    after: ['Upper Wickling Closes Road Over Sandwich', 'Upper Wickling takes this newspaper for the small advertisements. Its council read there that something had been left at our bus shelter, that it had not been opened, and that people were to keep well back. It closed the road at noon. Two men in padded suits watched from behind a wall until the goose ate it. {a}, whose sandwich it was, had to sign for the all-clear. They have left a sign, which is yellow, and says “SANDWICH”. {c} says that it is company.', 'Upper Wickling closed a road because of {a}’s sandwich, and put up a sign', 'busstop'],
  },
  {
    was: /^Trumpet Bought/, cast: 'ab',
    items: [
      { by: 'a', text: 'WANTED: Trumpet lessons. Need not be successful.', g: '{a} advertised for trumpet lessons that need not be successful' },
      { by: 'b', text: 'TRUMPET LESSONS given, to a high standard. Mondays at seven. The pupil knows where I live, having moved a chair up against it.', g: '{b} offered to teach {a} the trumpet that had been bought to annoy {b.them}' },
      { by: 'a', text: 'TRUMPET: I have had three lessons. I came in too early on two of the notes, and was told so through the wall.', g: '{a} took trumpet lessons from {b}', gap: [9, 12] },
      { by: 'a', text: 'FOR SALE: Trumpet. My teacher says that I have promise, and that is not what I bought it for.', g: '{a} sold the trumpet on being told by {b} that {a.they} had promise', gap: [6, 9] },
    ],
  },
  {
    was: /^Engagement Announced in Classified/, cast: 'ab', c: 'any',
    items: [
      { by: 'c', text: 'REGARDING {b}, advertised here among the articles for sale: My offer stands. I can collect.', g: '{c} made an offer for {b}, who had been advertised by mistake' },
      { by: 'a', text: '{b} is not for sale. The advertisement was an error, and we are to be married.', g: '{a} explained that {b} was not for sale' },
      { by: 'c', text: 'REGARDING {b}: I quite understand. Is there anything else in the same line?', g: '{c} asked {a} for something else like {b}' },
      { by: 'b', text: 'I should like it to be known that I have now seen the offer, and that it was a fair one.', g: '{b} called {c}’s offer for {b.them} a fair one' },
    ],
  },
  {
    was: /^Boot Thief Was Making/, cast: 'dac',
    items: [
      { by: 'a', text: 'WILL SWAP: One left boot, for a right. I now have two of the one and none of the other.', g: '{a} offered to swap a left boot for a right one' },
      { by: 'c', text: 'RIGHT BOOT: I have one, size nine. I was wearing it when I was questioned about the left ones on the word of {a}.', g: '{c} told {a} that {c.they} had a right boot' },
      { by: 'a', text: 'RIGHT BOOT: Nine is my size. I could come this evening.', g: '{a} offered to come for {c}’s boot' },
      { by: 'c', text: 'RIGHT BOOT: I am not swapping it. I wanted you to know that I have it.', g: '{c} would not swap the boot, and had only wanted {a} to know about it' },
    ], end: 'sour',
  },
  {
    was: /^Tortoise Laps Resident/, cast: 'a', c: 'any',
    items: [
      { by: 'a', text: 'NOTICE: Those who were within hearing when I was overtaken by the tortoise did not get the end of the story about the boiler. I shall be in the tea room at three.', g: '{a} offered to finish the story about the boiler' },
      { by: 'c', text: 'BOILER: I came at three, with a trolley. I had understood that there was a boiler for sale.', g: '{c} came to buy a boiler, and was told a story about one by {a}' },
      { by: 'a', text: 'BOILER: It is not for sale. The person with the trolley left before the part that explains why.', g: '{a} asked {c} to come back for the rest of the boiler' },
      { by: 'c', text: 'BOILER: I have heard the whole of it now. I am sorry that I asked, and I have bought the boiler.', g: '{c} bought the boiler, having heard all about it' },
    ],
  },
  {
    was: /^Detective Arrests Member/, cast: 'abd', c: 'any',
    items: [
      { by: 'b', text: 'RAKE: I have now said in front of an audience that I am sorry about the rake. Would the owner please come forward.', g: '{b} advertised for the owner of a rake that {b.they} {b.was} sorry about' },
      { by: 'c', text: 'RAKE: I lost one in the spring. I had not known that anybody was sorry.', g: '{c} answered {b}’s advertisement about a rake' },
      { by: 'b', text: 'RAKE: It was green, with a short handle. It was not short when I borrowed it.', g: '{b} described the rake' },
      { by: 'c', text: 'RAKE: Then it is not mine, which was brown. I should now like to know who is sorry about the brown one.', g: '{c} learned that {b} was sorry about a different rake' },
    ],
  },
  {
    was: /^Casserole Dish Returned Dirty/, cast: 'ab', c: 'any',
    items: [
      { by: 'a', text: 'FOUND, in my own dish: Part of a casserole that I did not make. The owner may have it by describing it.', g: '{a} advertised for the owner of a casserole left in {a.their} dish by {b}' },
      { by: 'c', text: 'CASSEROLE: Chicken, with leeks and a button.', g: '{c} described a casserole' },
      { by: 'a', text: 'CASSEROLE: There is no button.', g: '{a} told {c} that there was no button in it' },
      { by: 'c', text: 'CASSEROLE: There was when it left here. I should be glad to hear from anybody who had supper with {b}.', g: '{c} asked who had eaten a button at {b}’s' },
    ],
  },
  {
    was: /^Canal Closed to Shipping/, cast: 'ab', c: 'any',
    items: [
      { by: 'b', text: 'FREE TO COLLECTOR: Soil, from the canal. It is against my house. Buyer must take all of it.', g: '{b} advertised the soil from the canal, on condition that all of it was taken' },
      { by: 'c', text: 'SOIL: Thank you. I have taken all of it, and have now got down to what I think is the lawn.', g: '{c} took all of {b}’s soil, and then some of the lawn', gap: [3, 5] },
      { by: 'b', text: 'SOIL: The person collecting it may stop.', g: '{b} asked {c} to stop collecting soil', gap: [2, 3] },
      { by: 'c', text: 'SOIL: I was told all of it, and gave my word. There turns out to be a good deal.', g: '{c} went on collecting {b}’s soil, having given {c.their} word', gap: [2, 3] },
    ],
    after: ['Canal Back, With Water This Time', 'A trench has been dug along the side of {b}’s house by {c}, who had answered an advertisement for soil and been told to take all of it. It rained on Tuesday. The trench is eleven feet long and holds water very well, which is more than was ever said for the canal that the soil came out of. {b} looked at it from an upstairs window, and asked {c} whether {c.they} still had the soil. {c.They} had been told that there was no need to bring it back.', '{c} dug {b} a canal by mistake while collecting the soil from another one', 'square'],
  },
  {
    was: /^Poem Pinned to Wrong Door/, cast: 'ab', c: 'leyla',
    items: [
      { by: 'c', text: 'THE BANK thanks the writer of the poem that was on its door. The bank is married.', g: '{c} declined a poem on behalf of the bank' },
      { by: 'a', text: 'TO THE BANK: The poem was not for you. You were the wrong door.', g: '{a} told the bank that the poem was not for it' },
      { by: 'c', text: 'THE BANK has read the poem again in that light, and feels that “tall” ought to have told it something.', g: '{c} read {a}’s poem again on behalf of the bank' },
      { by: 'b', text: 'THE POEM: I have had it from the bank now, with their notes. I would have kept the second verse.', g: '{b} received {a}’s poem with the bank’s notes on it' },
    ],
  },
  // ---- Short exchanges between the two people concerned ----
  {
    was: /^Gnome Taken Hostage/, cast: 'ab',
    items: [
      { by: 'b', text: 'TO WHOEVER HAS THE GNOME: He does not like the cold. Please turn him round at midday.', g: '{b} advertised instructions for looking after a kidnapped gnome' },
      { by: 'a', text: 'THE GNOME is indoors and has been turned. What does he usually do in the evenings?', g: '{a} wrote to ask what {b}’s gnome did in the evenings', sign: 'Name withheld.' },
      { by: 'b', text: 'THE GNOME faces the road until six, and then the kitchen. Nobody has asked before.', g: '{b} explained the gnome’s evenings' },
      { by: 'a', text: 'THE GNOME is back on his step. I was getting no sleep. The scarf is his to keep.', g: '{a} returned {b}’s gnome, with a scarf', sign: 'Name withheld.' },
    ],
  },
  {
    was: /^Telescope Found Pointing/, cast: 'az',
    items: [
      { by: 'a', text: 'TO THE PERSON WITH MY TELESCOPE: I shall be in this evening from six, if you would like to bring it back.', g: '{a} told {z} when {a.they} would be in for {a.their} telescope' },
      { by: 'z', text: 'TELESCOPE: I saw that you were in. You were having soup, and I did not like to interrupt.', g: '{z} did not like to interrupt {a}’s soup to return a telescope' },
      { by: 'a', text: 'TELESCOPE: I was having soup because I was waiting. I shall be in again tonight.', g: '{a} waited in again for {a.their} telescope' },
      { by: 'z', text: 'TELESCOPE: You drew the curtains, and so I could not tell.', g: '{z} could not tell whether {a} was in, because of the curtains' },
    ],
  },
  {
    was: /^Parking Space Inherited/, cast: 'ab',
    items: [
      { by: 'a', text: 'TO LET: Parking space. Would suit anybody but one person.', g: '{a} advertised a parking space to anybody but {b}' },
      { by: 'b', text: 'PARKING SPACE: I should like to take it for a year. I can supply a reference from a space that I stood in before.', g: '{b} applied for {a}’s parking space' },
      { by: 'a', text: 'PARKING SPACE: It has gone.', g: '{a} told {b} that the space had gone' },
      { by: 'b', text: 'PARKING SPACE: It has not gone. I am in it.', g: '{b} confirmed from inside it that {a}’s parking space had not gone' },
    ], end: 'sour',
  },
  {
    was: /^Shortcut Closed to One/, cast: 'ab',
    items: [
      { by: 'b', text: 'TO WHOEVER DREW ME on the gate: The ears are good. Could I have a copy without the line through it?', g: '{b} asked for a copy of the drawing that kept {b.them} off {a}’s path' },
      { by: 'a', text: 'DRAWING: The line is the main part of it.', g: '{a} would not sell {b} the drawing without the line' },
      { by: 'b', text: 'DRAWING: I have been going the long way round for a week, and have lost half a stone. It is no longer like me.', g: '{b} said that {a}’s drawing was out of date', gap: [5, 8] },
      { by: 'a', text: 'DRAWING: It has been brought up to date from life. The line is new as well.', g: '{a} drew {b} again, and crossed {b.them} out again' },
    ],
  },
  {
    was: /^Weeds Delivered With Ribbon/, cast: 'ab', c: 'any',
    items: [
      { by: 'b', text: 'FOR SALE: Weeds, 20p a bunch. They were sent to me in spite, and have taken over the sink.', g: '{b} began selling the weeds that {a} had sent {b.them}' },
      { by: 'a', text: 'WEEDS: I picked those, and would have thought that 10p of the 20p was mine.', g: '{a} asked for half of the money for the weeds' },
      { by: 'b', text: 'WEEDS: One bunch sold so far, to {c}, who wanted something for a friend’s birthday. 10p enclosed.', g: '{b} sold a bunch of {a}’s weeds to {c}' },
      { by: 'a', text: 'THANK YOU to {c} for the birthday flowers. I know them.', g: '{a} was given {a.their} own weeds by {c}' },
    ],
  },
  {
    was: /^Eyes Meet Over Turnip/, cast: 'ab',
    items: [
      { by: 'a', text: 'TURNIP: It is my weekend. Would {b} please say whether it has been peeled.', g: '{a} asked {b} what had been done to their turnip' },
      { by: 'b', text: 'TURNIP: It was like that when it came to me.', g: '{b} said that the turnip had been like that' },
      { by: 'a', text: 'TURNIP: It was not. I made a drawing of it before it left.', g: '{a} had made a drawing of the turnip' },
      { by: 'b', text: 'TURNIP: We have talked, and had it as soup. There is some over, and we are not sure whose it is.', g: '{a} and {b} had their turnip as soup' },
    ], end: 'friends',
  },
  {
    was: /^Gate Recovered From Field/, cast: 'dac',
    items: [
      { by: 'd', text: 'WANTED: Something to lean on. I had a gate.', g: '{d} advertised for something to lean on, having had to give back {a}’s gate' },
      { by: 'a', text: 'TO LET: Use of a gate, for leaning, in the evenings. It would have to stay where it is.', g: '{a} offered {d} the use of a gate' },
      { by: 'd', text: 'GATE: I came last night, and there was somebody on it already.', g: '{d} found {a}’s gate occupied' },
      { by: 'a', text: 'GATE: That was me. I had never tried it. There is another side.', g: '{a} told {d} that there was another side to the gate' },
    ], end: 'friends',
  },
  {
    was: /^Jam Traced by Following/, cast: 'dac',
    items: [
      { by: 'a', text: 'TO THE PERSON WHO REPLACED MY JAM: What is in it? This is not a complaint.', g: '{a} asked what was in the jam that {d} had put in place of {a.theirs}' },
      { by: 'd', text: 'JAM: I should not like to say. It was my mother’s.', g: '{d} would not say what was in the jam' },
      { by: 'a', text: 'JAM: Is it quince?', g: '{a} guessed at the jam' },
      { by: 'a', text: 'FOR SALE: Jam, my own, new recipe. Six jars. Contains quince.', g: '{a} began selling {d}’s mother’s jam as {a.their} own', gap: [5, 7] },
    ], end: 'sour',
  },
  {
    was: /^House Renamed/, cast: 'ab',
    items: [
      { by: 'b', text: 'VISITORS: I am at the house with the blue door. Please take no notice of the sign.', g: '{b} advertised for visitors under the colour of {b.their} door' },
      { by: 'a', text: 'VISITORS to the house with the blue door should look for a red one, as of this morning.', g: '{a} painted {b}’s door again' },
      { by: 'b', text: 'VISITORS: I have taken the door off. Please ask for me by name.', g: '{b} took off {b.their} own door' },
      { by: 'b', text: 'THE HOUSE WITH NO DOOR is not a shop. Eleven people have been in, and one of them bought the lamp.', g: '{b} sold a lamp to somebody who took {b.their} house for a shop' },
    ],
  },
  {
    was: /^Flowers Sent to/, cast: 'ab',
    items: [
      { by: 'a', text: 'TO THE PERSON WHO HAD FLOWERS FROM NOBODY: Nobody hopes that they have opened.', g: '{a} advertised to {b} as Nobody', sign: 'Nobody.' },
      { by: 'b', text: 'TO NOBODY: They have opened. I have not told anybody about them except for {a}.', g: '{b} answered Nobody, and mentioned {a}' },
      { by: 'a', text: 'NOBODY will be on the bench by the pond at four, by chance.', g: '{a} arranged to be on a bench by chance', sign: 'Nobody.' },
      { by: 'b', text: 'TO NOBODY: I came at four, and {a} was in the way. We had a nice time in spite of it.', g: '{b} went to meet Nobody, and found {a}' },
    ], end: 'friends',
  },
  {
    was: /^Loyalty Card Revoked/, cast: 'ab', c: 'moira',
    items: [
      { by: 'b', text: 'WANTED: One stamp, to finish a loyalty card. The card is void, so it would only be for me.', g: '{b} asked for the last stamp on a void loyalty card' },
      { by: 'c', text: 'THE TEA ROOM cannot stamp a void card. It would have to have been stamped before.', g: '{c} explained why {b}’s card could not be stamped' },
      { by: 'b', text: 'STAMP: Could it have been?', g: '{b} asked {c} whether the card could have been stamped before' },
      { by: 'c', text: 'THE TEA ROOM has found a stamp on the floor with Tuesday’s date on it. It makes no difference to the tea.', g: '{c} found {b} a stamp, and still would not give {b.them} the tea' },
    ],
  },
  {
    was: /^Nine Casseroles Left/, cast: 'b', c: 'any',
    items: [
      { by: 'b', text: 'NINE CASSEROLE DISHES to be collected. They are washed. I do not wish to marry.', g: '{b} advertised nine casserole dishes, and said that {b.they} did not wish to marry' },
      { by: 'c', text: 'DISHES: Mine is the blue one. I did not wish to marry either. I had been told that you were ill.', g: '{c} asked {b} for the blue dish' },
      { by: 'b', text: 'BLUE DISH: I am quite well, thank you.', g: '{b} told {c} that {b.they} {b.was} quite well' },
      { by: 'c', text: 'BLUE DISH: Then I should like the casserole back.', g: '{c} asked {b} for a casserole back, on hearing that {b.they} {b.was} well' },
    ], end: 'sour',
  },
  {
    was: /^Leaving Party Held/, cast: 'b', c: 'any',
    items: [
      { by: 'b', text: 'CLOCK, given to me for leaving. I have not left. Does anybody want it back?', g: '{b} offered to return the clock from {b.their} leaving party' },
      { by: 'c', text: 'CLOCK: We put in 50p each. It was for you to go.', g: '{c} reminded {b} what the clock had been for' },
      { by: 'b', text: 'CLOCK: I have been to Upper Wickling for the day, if that helps. I took a bag.', g: '{b} went to Upper Wickling for the day in order to keep a clock' },
      { by: 'c', text: 'CLOCK: We have talked it over, and it counts.', g: '{c} announced that {b} could keep the clock' },
    ],
  },
  {
    was: /Handed Secret Documents/, cast: 'b', c: 'any',
    items: [
      { by: 'b', text: 'TO THE FOUR PEOPLE WHO GAVE ME ENVELOPES: I am not a spy. I have read them all, and the one about the van is very good.', g: '{b} thanked the author of a secret document about a van' },
      { by: 'c', text: 'VAN: That was mine. Which part?', g: '{c} admitted to a secret document, on hearing that {b} had liked it' },
      { by: 'b', text: 'VAN: The part where it comes back.', g: '{b} told {c} which part of the secret document {b.they} had liked' },
      { by: 'c', text: 'VAN: There is more. I have never shown it to anyone. I could leave it behind the clock.', g: '{c} wrote more secret documents for {b} to read' },
    ], end: 'friends',
  },
  {
    was: /^Cat Found to Have Been/, cast: 'a', c: 'any',
    items: [
      { by: 'a', text: 'TO THE FIVE OTHER HOUSEHOLDS: Colonel has his supper here at six. It would help to know if he has also had it at five.', g: '{a} asked five other households about the cat’s supper' },
      { by: 'c', text: 'THE CAT has it here at five, under the name of Beverley. I had been told that he was delicate.', g: '{c} gave the cat its supper an hour before {a} did' },
      { by: 'a', text: 'THE CAT is delicate. He has it warmed.', g: '{a} told {c} how the cat had its supper' },
      { by: 'imogen', text: 'THE CAT: We are a seventh household, and did not know that there were others. He told us that he had nobody.', g: '{x} learned that the cat had six other households' },
    ],
  },
  // ---- Corrections that argue back ----
  {
    was: /^Resident Described as “Fine”/, cast: 'ab',
    items: [
      { by: 'b', fix: true, text: 'We reported that {b} had called {a} “fine”, after a pause. {b} tells us that there was no pause. We asked whether {b.they} {b.was} sure. There was a pause.', g: '{b} denied having paused before calling {a} “fine”' },
      { by: 'a', fix: true, text: '{a} has asked for the length of the pause to be printed. It was four seconds.', g: '{a} had the length of {b}’s pause printed' },
      { by: 'b', fix: true, text: '{b} says that the four-second pause given here belonged to the second “fine”, and not to the first. We do not have a figure for the first. {a} does.', g: '{b} disputed which pause had been measured, and {a} had both' },
    ], end: 'sour',
  },
  {
    was: /^Apology Delivered in Wrong Tone/, cast: 'ab',
    items: [
      { by: 'a', fix: true, text: '{a} says that the apology to {b} was sincere, and has asked us to print it without the tone. It reads: “Sorry.”', g: '{a} had an apology to {b} printed without the tone' },
      { by: 'b', fix: true, text: '{b} has seen the apology printed here, and wishes to know what {a} meant by the full stop.', g: '{b} objected to the full stop in {a}’s apology' },
      { by: 'a', fix: true, text: 'There was no full stop in the original. It was ours, and we are sorry for it. {b} says that it was the only part that had sounded meant.', g: 'this newspaper took the blame for the full stop in {a}’s apology to {b}' },
    ],
  },
  {
    was: /^Portrait Unveiled of/, cast: 'ab',
    items: [
      { by: 'b', fix: true, text: 'We described a portrait as showing {b} from behind. {b} has been to this office to say that it is not {b.them}. We compared the two as {b.they} {b.was} leaving.', g: '{b} denied being the back in {a}’s portrait' },
      { by: 'b', fix: true, text: '{b} would like it to be known that {b.they} now {b.does} not leave rooms with {b.their} back to people. We had noticed. {b.They} knocked over our hat stand.', g: '{b} began leaving rooms backwards because of {a}’s portrait' },
      { by: 'a', fix: true, text: '{a}’s portrait of {b} is not, as we said, entitled “Going, At Last”. {a} has changed it to “Still Here”.', g: '{a} changed the title of the portrait of {b} to “Still Here”' },
    ],
  },
  {
    was: /^Name Mispronounced for Ninth/, cast: 'ab',
    items: [
      { by: 'b', fix: true, text: '{b} denies being unable to pronounce {a}’s name. {b.They} telephoned to say so, and asked to be put through to {a}. We put {b.them} through to a coal merchant.', g: '{b} rang this newspaper about {a}, and was put through to a coal merchant' },
      { by: 'a', fix: true, text: '{a} has supplied a guide to the pronunciation of {a.their} name, for the use of {b}. We have not printed it, as nobody in this office could agree on it either.', g: '{a} sent in a guide to {a.their} own name, for {b}' },
    ], end: 'sour',
  },
  {
    was: /^Thank-You Letter Contained/, cast: 'ab',
    items: [
      { by: 'a', fix: true, text: 'We said that {b} had given {a}’s chutney a mark out of ten. We did not say what it was. {a} has asked us not to.', g: '{a} asked this newspaper not to print a mark' },
      { by: 'b', fix: true, text: '{b} feels that our report about the chutney left people to think the worst. It was a four.', g: '{b} had the mark for {a}’s chutney printed' },
      { by: 'a', fix: true, text: 'The four was for the lid. {a} has asked us to make this clear. The chutney itself was not marked, owing to the lid.', g: '{a} established that {b} had not managed to open the chutney' },
    ],
  },
  {
    was: /^[\p{L}-]+ Is Fine$/u, cast: 'cab',
    items: [
      { by: 'c', fix: true, text: '{c} has asked us to say again that {c.they} {c.is} fine about {a} and {b}.', g: '{c} had it printed again that {c.they} {c.was} fine about {a} and {b}' },
      { by: 'c', fix: true, text: 'The notice saying that {c} was fine appeared at the bottom of the page. {c} thinks that this may have given the wrong impression.', g: '{c} complained of how low on the page {c.they} {c.was} fine' },
      { by: 'c', fix: true, text: '{C} IS FINE. This is the largest that we have.', g: '{c} was fine in capital letters' },
    ],
  },
  {
    was: /^Forty Attend/, cast: 'ae',
    items: [
      { by: 'a', fix: true, text: 'We said that {a} would be taking a bath at eight. We should have said that {a.they} would be giving a talk. {a.They} did take the bath.', g: 'this newspaper corrected the matter of {a}’s bath' },
      { by: 'a', fix: true, text: '{a} did not invite forty people to {a.their} bath, and has asked us to say so. We did not say that {a.they} had. We gave the time.', g: '{a} denied having invited forty people to a bath' },
      { by: 'a', fix: true, text: 'At the request of {a} we shall not be referring again to the bath that {a.they} took at eight, in front of about forty people.', g: '{a} asked this newspaper to stop mentioning the bath' },
    ], end: 'sour',
  },
  {
    was: /^Misprint Puts/, cast: 'ae',
    items: [
      { by: 'a', fix: true, text: 'We said that {a} had the navy. For “navy”, please read “gravy”, except where ships are mentioned.', g: 'this newspaper took the navy away from {a}' },
      { by: 'a', fix: true, text: 'An admiral has written to ask where our correction leaves him. {a} replied for us. {a.They} told him to stay where he was.', g: '{a} gave an order to an admiral' },
      { by: 'a', fix: true, text: '{a} never had the gravy either, and has only now thought to mention it. We are trying to find out who does.', g: '{a} admitted that {a.they} had not had the gravy either' },
    ],
  },
  {
    was: /^Recipe Omits Word/, cast: 'ae',
    items: [
      { by: 'a', fix: true, text: 'The recipe supplied by {a}: Not.', g: 'this newspaper printed the word that was missing from {a}’s recipe' },
      { by: 'a', fix: true, text: 'Several readers have asked where in {a}’s recipe the “not” should go. It goes before “light”.', g: 'this newspaper said where the “not” went in {a}’s recipe' },
      { by: 'a', fix: true, text: '{a} says that there were two.', g: '{a} pointed out that {a.their} recipe had been missing two words' },
    ],
  },
  {
    was: /^Advertisement Sells/, cast: 'ae',
    items: [
      { by: 'a', fix: true, text: 'The house offered free by {a} was a mouse. The mouse has gone.', g: 'this newspaper explained that {a}’s house had been a mouse' },
      { by: 'a', fix: true, text: 'The couple who came to see about {a}’s house have asked us to say that they were never told about a mouse.', g: 'the couple in {a}’s box room complained about the mouse' },
      { by: 'a', text: 'FREE: Couple. {a} has asked for it to be spelled exactly like that.', g: '{a} advertised the couple in the box room' },
    ],
  },
  {
    was: /Reported Dead, Asks for/, cast: 'ae',
    items: [
      { by: 'a', fix: true, text: '{a} is not dead. We regret the error, and have asked for the wreath back.', g: 'this newspaper admitted that {a} was not dead' },
      { by: 'a', fix: true, text: '{a} says that it was a good wreath, and that {a.they} would sooner keep it. We have explained that it is needed.', g: '{a} wished to keep the wreath' },
    ],
  },
]

/** Gives everybody their short names, as in the rest of the small print. */
const people = (e: TownEvent, cast: string, w: World): Record<string, Resident> =>
  Object.fromEntries([...cast].flatMap((l, i) => (e.actors[i] ? [[l, w.get(e.actors[i]!)]] : [])))
const about = (e: TownEvent, was: RegExp) => was.test(e.kind === 'small' ? e.gist : e.headline)
const recent = (w: World, days: number) => {
  const out: TownEvent[] = []
  for (let i = w.events.length - 1; i >= 0 && w.events[i]!.day >= w.day - days; i--) if (w.events[i]!.day < w.day && w.events[i]!.day > 0) out.push(w.events[i]!)
  return out
}
const uses = (text: string, l: string) => new RegExp(`\\{${l}[.}]`).test(text)

function exchange(w: World, x: Exchange, cause: TownEvent): void {
  const cast = people(cause, x.cast, w)
  const a = cast[x.items[0]!.by] ?? Object.values(cast)[0]!
  if (x.c) {
    const others = [...Object.values(cast), w.get('marjorie'), ...x.items.flatMap(i => (i.by.length > 1 ? [w.get(i.by)] : []))]
    cast.c = x.c.length > 1 && x.c !== 'any' && x.c !== 'foe' ? w.get(x.c) : w.someone(r => (others.some(o => o.home === r.home) ? 0 : x.c === 'foe' ? 5 + (w.grudge(r, a)?.heat ?? 0) : 1), others)
  }
  const next = (i: number, last: TownEvent) => {
    const t = x.items[i]!
    const by = cast[t.by] ?? w.get(t.by)
    // {x} is a writer from outside the story, and {C} a name in capitals.
    const all: Record<string, Resident> = { ...cast, x: by }
    const text = t.text.replace(/\{([A-Z])\}/g, (_, l: string) => `${all[l.toLowerCase()]!.title} ${all[l.toLowerCase()]!.last}`.toUpperCase()).replace(/\{(\w)\}/g, '{$1.short}')
    const who = { [t.by.length > 1 ? 'x' : t.by]: by, ...Object.fromEntries(Object.entries(all).filter(([l]) => uses(t.g, l))) }
    const e = w.emit({
      kind: t.fix ? 'correction' : 'advert', section: 'Society', place: 'paper', who: Object.assign(who, Object.fromEntries(Object.entries(all).filter(([l, r]) => uses(text, l) && !Object.values(who).includes(r)))),
      head: t.fix ? 'Correction' : 'Small Advertisement', body: text, gist: t.g, cause: last, weight: 2,
    })
    if (t.fix) w.correction(by, text, all, e)
    else w.classified(by, text, all, e, t.sign)
    const more = x.items[i + 1]
    if (more) return w.later('smallad', w.rng.int(...(more.gap ?? [2, 4])), () => next(i + 1, e))
    const [p, q] = [...new Set(x.items.map(i => cast[i.by]))].filter(r => r !== undefined)
    if (p && q && x.end === 'friends') w.forgive(p, q)
    if (p && q && x.end === 'sour') { w.resent(p, q, e, 34); w.resent(q, p, e, 26) }
    if (!x.after) return
    const [head, body, gist, place] = x.after
    w.later('smallad', w.rng.int(2, 4), () => {
      const said = head + body + gist
      w.emit({ kind: 'adafter', section: 'Town', place, who: Object.fromEntries(Object.entries(cast).filter(([l]) => uses(said, l))), head, body, gist, cause: e, weight: 6 })
      if (x.leaves) w.memo.set('left:' + x.leaves, w.day)
    })
  }
  next(0, cause)
}

/** Once a day: whether something lately in the paper has started an exchange. */
export function openExchange(w: World): void {
  const last = w.memo.get('exchange') ?? -99
  if (w.day - last < 9) return // So that they last the year.
  const ready = recent(w, 6).flatMap(e => {
    const x = EXCHANGES.find(x => about(e, x.was))
    return x && w.day - (w.memo.get('exchange:' + x.was.source) ?? -999) > 350 && !(x.c && x.c.length > 4 && e.actors.includes(x.c)) && !x.items.some(i => i.by.length > 1 && e.actors.includes(i.by)) ? [{ e, x }] : []
  })
  if (!ready.length) return
  const { e, x } = ready[w.rng.int(0, ready.length - 1)]!
  w.memo.set('exchange', w.day)
  w.memo.set('exchange:' + x.was.source, w.day)
  w.memo.set('advertised:' + e.id, w.day)
  exchange(w, x, e)
}

/** `{a}` places it. A one-off is printed about something that has been in the paper in the last week or so. */
export type OneOff = [was: RegExp, cast: string, by: string, text: string]
const AGAIN_AFTER = 200

function oneOff(w: World, pool: readonly OneOff[], key: string): { by: Resident; text: string; cast: Record<string, Resident>; e: TownEvent } | undefined {
  const ready = recent(w, 9).flatMap(e => {
    if (w.memo.has('advertised:' + e.id)) return []
    return pool.flatMap((x, i) => {
      const last = w.memo.get(key + i)
      if (!about(e, x[0]) || (last !== undefined && w.day - last < AGAIN_AFTER)) return []
      const by = people(e, x[1], w)[x[2]] ?? (x[2].length > 1 ? w.get(x[2]) : undefined)
      return by && w.day - (w.memo.get(key + by.id) ?? -99) > 14 && !w.memo.has(`${key}${i}:${by.id}`) ? [{ e, x, i, by, fresh: last === undefined }] : []
    })
  })
  // Anything not yet used goes first, and stories in the paper before small talk, of which there is always more.
  const found = w.rng.weighted(ready, r => (r.fresh ? 6 : 1) * (r.e.kind === 'small' ? 1 : 5))
  if (!found) return
  const { e, x, i, by } = found
  w.memo.set(key + i, w.day)
  w.memo.set(`${key}${i}:${by.id}`, w.day)
  w.memo.set(key + by.id, w.day)
  w.memo.set('advertised:' + e.id, w.day)
  return { by, text: x[3].replace(/\{(\w)\}/g, '{$1.short}'), cast: people(e, x[1], w), e }
}

/** Fills up the page, as far as there is anything true to fill it with. */
export function fillSmallPrint(w: World): void {
  const want = w.rng.weighted([0, 1, 2], n => [2, 6, 2][n]!)!
  while (w.desk.classifieds.length < want) {
    const x = oneOff(w, ADVERTS, 'ad:')
    if (!x) break
    w.classified(x.by, x.text, x.cast, x.e)
  }
  if (!w.desk.corrections.length && w.rng.chance(0.28)) {
    const x = oneOff(w, FIXES, 'fix:')
    if (x) w.correction(x.by, x.text, x.cast, x.e)
  }
}
