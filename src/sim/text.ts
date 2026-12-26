import type { Resident } from './types.ts'

export type Vars = Record<string, Resident | string | number | undefined>
/** 'short' and 'clause' use "Mr. Pell" throughout; 'gist' and 'clause' leave the first letter alone, for use mid-sentence. */
export type Mode = 'head' | 'body' | 'gist' | 'short' | 'clause'

const PRO = {
  he: { they: 'he', them: 'him', their: 'his', theirs: 'his', themself: 'himself', is: 'is', was: 'was', has: 'has', does: 'does' },
  she: { they: 'she', them: 'her', their: 'her', theirs: 'hers', themself: 'herself', is: 'is', was: 'was', has: 'has', does: 'does' },
  they: { they: 'they', them: 'them', their: 'their', theirs: 'theirs', themself: 'themself', is: 'are', was: 'were', has: 'have', does: 'do' },
} as const

export const cap = (s: string) => s.replace(/^(["“‘]?)(\p{Ll})/u, (_, q: string, c: string) => q + c.toUpperCase())
export const shortName = (r: Resident) => `${r.title} ${r.last}`
export const fullName = (r: Resident) => `${r.first} ${r.last}`
const isResident = (v: unknown): v is Resident => typeof v === 'object' && v !== null && 'quirk' in v

/** "Harold Pell, 61, the baker," with a reminder of recent notoriety if there is any. */
function intro(r: Resident, day: number, topic?: string): string {
  const f = r.fame
  const recent = f && f.what !== topic && day - f.day >= 1 && day - f.day < 24
  if (recent && (day + r.age) % 5 < 2) {
    const bits = [`${r.job} associated with ${f.what}`, `${r.job} and a central figure in ${f.what}`, `${r.job}, last mentioned here in connection with ${f.what}`]
    return `${fullName(r)}, ${bits[(day + r.first.length) % 3]},`
  }
  return `${fullName(r)}, ${r.age}, ${r.job},`
}

/**
 * Fills a template. `{a}` is a resident: in a body the first mention becomes a full introduction and later
 * ones "Mr. Pell"; in a gist it is the full name; in a headline the surname.
 * `{a.their}`, `{a.first}`, `{a.job}`, `{a.role}`, and pronoun verbs `{a.is}`, `{a.has}`, `{a.was}` also work.
 */
export function say(template: string, vars: Vars, mode: Mode, day: number, topic?: string): string {
  const seen = new Set<string>()
  const out = template.replace(/\{(\w+)(?:\.(\w+))?\}(['’]s)?/g, (whole, key: string, field: string | undefined, poss: string | undefined) => {
    const v = vars[key]
    if (v === undefined) throw new Error(`Template is missing {${key}}: ${template}`)
    if (!isResident(v)) return String(v) + (poss ? '’s' : '')
    const tail = poss ? '’s' : ''
    if (!field) {
      if (mode === 'head') return v.last + tail
      if (mode === 'gist') return fullName(v) + tail
      if (mode === 'short' || mode === 'clause' || seen.has(v.id)) return shortName(v) + tail
      seen.add(v.id)
      return poss ? fullName(v) + tail : intro(v, day, topic)
    }
    if (field === 'full') { seen.add(v.id); return fullName(v) + tail }
    if (field === 'short') { seen.add(v.id); return shortName(v) + tail }
    if (field === 'intro') { seen.add(v.id); return intro(v, day, topic) + tail }
    if (field === 'first' || field === 'last' || field === 'job' || field === 'role' || field === 'age') return v[field] + tail
    const p = PRO[v.pro] as Record<string, string>
    const word = p[field.toLowerCase()]
    if (word === undefined) throw new Error(`Unknown field ${whole}`)
    return (field[0] === field[0]!.toUpperCase() ? cap(word) : word) + tail
  })
  const tidy = out.replace(/,(”?)([,.;:?!])/g, '$1$2').replace(/,\)/g, ')').replace(/\s+/g, ' ').trim()
  return mode === 'gist' || mode === 'clause' ? tidy : tidy.replace(/(^|[.!?]”? )(\p{Ll})/gu, (_, p: string, c: string, i: number) =>
    // Abbreviations such as "Mr." and "a.m." do not start sentences.
    p && /(?:Mr|Mrs|Ms|Mx|Dr|Rev|St|a\.m|p\.m)$/.test(tidy.slice(0, i)) ? p + c : p + c.toUpperCase())
}

const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'into', 'is', 'it', 'of', 'off', 'on', 'or', 'over', 'the', 'to', 'up', 'with', 'not'])
export const titleCase = (s: string) => s.split(' ').map((w, i) => (i > 0 && SMALL.has(w) ? w : w.replace(/^([‘“]?)(\p{Ll})/u, (_, q: string, c: string) => q + c.toUpperCase()))).join(' ')
export const listOf = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`)
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
export const num = (n: number) => NUM[n] ?? String(n)
