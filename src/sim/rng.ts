/** Small seeded random generator (mulberry32). The whole town is a function of its seed. */
export class Rng {
  private s: number
  constructor(seed: number) { this.s = seed >>> 0 }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0
    let t = this.s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  /** Integer in [lo, hi], inclusive. */
  int(lo: number, hi: number): number { return lo + Math.floor(this.next() * (hi - lo + 1)) }
  chance(p: number): boolean { return this.next() < p }
  weighted<T>(items: readonly T[], weight: (t: T) => number): T | undefined {
    const ws = items.map(i => Math.max(0, weight(i)))
    const total = ws.reduce((a, b) => a + b, 0)
    if (total <= 0) return undefined
    let x = this.next() * total
    for (let i = 0; i < items.length; i++) { x -= ws[i]!; if (x < 0) return items[i] }
    return items.findLast((_, i) => ws[i]! > 0)
  }
}

export function hashSeed(text: string): number {
  let h = 2166136261
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0)!, 16777619)
  return h >>> 0
}
