import type { Paper, Resident } from './types.ts'

const COMMON = new Set('a an and as at but by for from in into is it its of off on or over the to up with not no after his her their be has'.split(' '))

/** A headline with the people taken out, as a set of telling words. "Oddy Buys Trumpet" and "Pell Buys Trumpet" are the same joke. */
export function shape(headline: string, residents: readonly Resident[]): Set<string> {
  let t = ` ${headline.toLowerCase().replace(/[’']s\b/g, '').replace(/[^\p{L}\p{N}\s-]/gu, ' ')} `
  for (const r of residents) for (const n of [r.last, r.first, r.role]) t = t.replaceAll(` ${n.toLowerCase()} `, ' ')
  return new Set(t.split(/\s+/).filter(x => x && !COMMON.has(x)))
}
/** Shared words as a fraction of all words used by either (Jaccard index). */
export function likeness(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return a.size === b.size ? 1 : 0
  const shared = [...a].filter(x => b.has(x)).length
  return shared / (a.size + b.size - shared)
}

export interface Repetition {
  headlines: number
  /** Share of headlines that resemble one from the previous 30 days. */
  recent: number
  /** Share of headlines that resemble any earlier one. */
  ever: number
  /** The most often repeated headlines, with how many times each kind ran. */
  worst: [string, number][]
}
export const SIMILAR = 0.6

export function measureRepetition(papers: readonly Paper[], residents: readonly Resident[]): Repetition {
  const all = papers.flatMap(p => [p.lead, ...p.stories].map(s => ({ day: p.day, text: s.headline, shape: shape(s.headline, residents) })))
  const groups: { text: string; shape: Set<string>; n: number }[] = []
  let recent = 0, ever = 0
  all.forEach((h, i) => {
    const alike = all.slice(0, i).filter(o => likeness(o.shape, h.shape) >= SIMILAR)
    if (alike.length) ever++
    if (alike.some(o => h.day - o.day <= 30)) recent++
    const g = groups.find(g => likeness(g.shape, h.shape) >= SIMILAR)
    if (g) g.n++
    else groups.push({ ...h, n: 1 })
  })
  return { headlines: all.length, recent: recent / all.length, ever: ever / all.length, worst: groups.filter(g => g.n > 1).sort((a, b) => b.n - a.n).slice(0, 10).map(g => [g.text, g.n]) }
}
