/** Every public place. `row`/`col` position it on the map; `at` is how the paper says it. */
export interface Place { id: string; name: string; at: string; row: number; col: number; kind: 'work' | 'open' }
const p = (id: string, name: string, at: string, row: number, col: number, kind: Place['kind'] = 'work'): Place => ({ id, name, at, row, col, kind })
export const PLACES: Place[] = [
  p('church', "St. Odo's", "at St. Odo's", 0, 0),
  p('undertaker', 'Grieve & Sons', "at the undertaker's", 0, 1),
  p('school', 'School', 'at the school', 0, 2),
  p('library', 'Library', 'in the library', 0, 3),
  p('museum', 'Museum of Gravel', 'at the Museum of Gravel', 0, 4),
  p('vet', 'Vet', "at the vet's", 0, 5),
  p('farm', 'Hensley Farm', 'at Hensley Farm', 0, 6, 'open'),
  p('bakery', 'Pell & Daughter', 'at the bakery', 1, 0),
  p('oddys', "Oddy's Stores", "in Oddy's Stores", 1, 1),
  p('else', 'Everything Else', 'in Everything Else', 1, 2),
  p('square', 'Town Square', 'in the square', 1, 3, 'open'),
  p('hall', 'Town Hall', 'at the town hall', 1, 4),
  p('police', 'Constabulary', 'at the constabulary', 1, 5),
  p('surgery', 'Surgery', 'at the surgery', 1, 6),
  p('pub', 'The Reasonable Swan', 'in the Reasonable Swan', 2, 0),
  p('butcher', 'Thorne Meats', "at the butcher's", 2, 1),
  p('florist', 'Thorne Flowers', "at the florist's", 2, 2),
  p('post', 'Post Office', 'in the post office', 2, 3),
  p('bank', 'Bank', 'at the bank', 2, 4),
  p('paper', 'The Observer', 'at the offices of this newspaper', 2, 5),
  p('salon', "Ines's", "at the hairdresser's", 2, 6),
  p('allotments', 'Allotments', 'at the allotments', 3, 0, 'open'),
  p('garage', 'Demir Motors', 'at the garage', 3, 1),
  p('tearoom', 'Kettle Tea Room', 'in the tea room', 3, 2),
  p('theatre', 'Playhouse', 'at the Playhouse', 3, 3),
  p('launderette', 'Launderette', 'in the launderette', 3, 4),
  p('busstop', 'Bus Shelter', 'at the bus shelter', 3, 5, 'open'),
  p('pond', 'Duck Pond', 'at the pond', 3, 6, 'open'),
]
export const PLACE = new Map(PLACES.map(x => [x.id, x]))
export const HANGOUTS = ['pub', 'tearoom', 'square', 'pond', 'library', 'allotments', 'busstop', 'launderette']
