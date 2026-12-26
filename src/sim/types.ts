export type Trait =
  | 'proud' | 'petty' | 'nosy' | 'romantic' | 'schemer' | 'anxious' | 'kind' | 'stubborn' | 'vain' | 'gullible'
  | 'litigious' | 'competitive' | 'secretive' | 'cheerful' | 'pedantic' | 'gloomy' | 'honest' | 'dramatic'
export type Pronouns = 'he' | 'she' | 'they'
export type Section =
  | 'Town' | 'Council' | 'Constabulary' | 'Society' | 'Arts' | 'Sport' | 'Business' | 'Courts' | 'Nature' | 'Enterprise'

export interface Resident {
  id: string
  title: string
  first: string
  last: string
  pro: Pronouns
  age: number
  /** With article, for prose: "the baker". */
  job: string
  /** For headlines: "Baker". */
  role: string
  work: string
  home: number
  traits: Trait[]
  quirk: string
  /** Third-person verb phrase: "has never finished a book". */
  secret: string
  secretOut?: number
  want: string
  partner?: string
  /** 'married' | 'courting' | 'engaged' when partner is set. */
  bond?: 'married' | 'courting' | 'engaged'
  kin: string[]
  /** What the town currently associates them with, e.g. "the canal". */
  fame?: { what: string; day: number }
  /** How a serving mayor was styled before taking office. */
  before?: { title: string; job: string; role: string }
  /** Recent press attention; decays daily. Used to share the limelight. */
  spotlight: number
  look: { skin: string; hair: string; coat: string; hat: number }
}

export interface TownEvent {
  id: number
  day: number
  hour: number
  kind: string
  section: Section
  place: string
  actors: string[]
  headline: string
  body: string
  /** One past-tense clause with no leading capital or final stop. Used in life stories and as background. */
  gist: string
  /** The same clause using short names, for when everyone has been introduced. */
  gistShort: string
  causes: number[]
  effects: number[]
  weight: number
}

export interface Grudge { from: string; to: string; event: number; heat: number; day: number }
/** `limit` is how many breaches the town will stand before repealing it. */
export interface Law { id: number; text: string; breach: string; event: number; by: string; breaches: number; limit: number; day: number }
export interface Motion { law: string; breach: string; by: string; cause: number }
export interface Story { section: Section; headline: string; body: string; background?: string; event: number }
export interface Letter { text: string; from: string; signed: string; event?: number }
/** An advertisement or a correction. Every one belongs to somebody, and comes of something that happened. */
export interface Notice { text: string; from: string; event: number }
export interface Paper {
  day: number
  date: string
  ear: string
  lead: Story
  stories: Story[]
  /** Now and then, for an object. */
  obituary?: Story
  briefs: { text: string; event: number }[]
  letters: Letter[]
  classifieds: Notice[]
  corrections: Notice[]
  forecast: string
  figures: { label: string; value: string }[]
}
