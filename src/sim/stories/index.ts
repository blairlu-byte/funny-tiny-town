import type { Starter } from '../world.ts'
import { ideas } from './ideas.ts'
import { feuds } from './feuds.ts'
import { romance } from './romance.ts'
import { secrets } from './secrets.ts'
import { lending } from './lending.ts'
import { mysteries } from './mysteries.ts'
import { rumours } from './rumours.ts'
import { animals } from './animals.ts'
import { clubs } from './clubs.ts'
import { contests } from './contests.ts'
import { smalltalk } from './smalltalk.ts'

export const STARTERS: Starter[] = [...ideas, ...feuds, ...romance, ...secrets, ...lending, ...mysteries, ...rumours, ...animals, ...clubs, ...contests, ...smalltalk]
