export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
export type Weekday = (typeof WEEKDAYS)[number]
const MONTHS: [string, number][] = [
  ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31],
  ['September', 30], ['October', 31], ['November', 30], ['December', 31], ['January', 31], ['February', 28],
]
/** Day 1 is Monday 1 March. */
export const weekday = (day: number): Weekday => WEEKDAYS[(((day - 1) % 7) + 7) % 7]!
export function monthDay(day: number): string {
  let d = (((day - 1) % 365) + 365) % 365
  for (const [name, len] of MONTHS) { if (d < len) return `${d + 1} ${name}`; d -= len }
  return ''
}
export const fullDate = (day: number) => (day < 1 ? 'Before our records began' : `${weekday(day)}, ${monthDay(day)}`)
/** How the paper refers to a past day. */
export function whenPhrase(day: number, today: number): string {
  if (day < 1) return 'some years ago'
  const ago = today - day
  if (ago <= 0) return 'earlier today'
  if (ago === 1) return 'yesterday'
  if (ago < 7) return `on ${weekday(day)}`
  return `on ${monthDay(day)}`
}
export function season(day: number): 'spring' | 'summer' | 'autumn' | 'winter' {
  const d = (day - 1) % 365
  return d < 92 ? 'spring' : d < 184 ? 'summer' : d < 275 ? 'autumn' : 'winter'
}
