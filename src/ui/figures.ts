import type { Resident } from '../sim/types.ts'

/** A resident as a small standing figure, feet at 0,0. */
export function figure(r: Resident): string {
  const { skin, hair, coat, hat } = r.look
  const long = r.pro === 'she' ? `<path d="M-5.5-21v7h11v-7z" fill="${hair}"/>` : ''
  const hats = ['', '', `<path d="M-7.5-25h15v2h-15zM-4.5-30h9v5h-9z" fill="#2c3230"/>`, `<path d="M-5.5-24a5.5 5 0 0 1 11 0h3v1.6h-14z" fill="${coat}"/>`, ''][hat]!
  return `<ellipse cy="0" rx="7" ry="2.2" fill="#000" opacity=".18"/><path d="M-3.5-6h3v6h-3zM.5-6h3v6h-3z" fill="#2c3230"/>${long}<path d="M-6-5v-5a6 6 0 0 1 12 0v5z" fill="${coat}"/><circle cy="-19" r="5.2" fill="${skin}"/><path d="M-5.4-19a5.4 5.4 0 0 1 10.8 0q-5-3.4-10.8 0z" fill="${hair}"/>${hats}`
}

export function portrait(r: Resident): string {
  const { skin, hair, coat, hat } = r.look
  const h = [...r.id].reduce((a, c) => a + c.charCodeAt(0), 0)
  const stern = r.traits.some(t => ['gloomy', 'petty', 'stubborn', 'proud'].includes(t)), merry = r.traits.includes('cheerful'), old = r.age > 62
  const mouth = merry ? 'M42 68q8 7 16 0' : stern ? 'M43 71q7-4 14 0' : 'M43 69h14'
  const brows = r.traits.includes('anxious') ? 'M34 45l9-4M66 45l-9-4' : stern ? 'M34 42l10 3M66 42l-10 3' : 'M34 43h10M56 43h10'
  const long = r.pro === 'she' || (r.pro === 'they')
  const back = long ? (h % 2 ? `<path d="M22 50a28 30 0 0 1 56 0v32H22z" fill="${hair}"/>` : `<circle cx="50" cy="20" r="11" fill="${hair}"/><circle cx="50" cy="46" r="28" fill="${hair}"/>`) : ''
  const beard = r.pro === 'he' && h % 3 === 0 ? `<path d="M27 56q2 28 23 28t23-28q-8 8-23 6-15 2-23-6z" fill="${hair}"/>` : ''
  const glasses = h % 4 === 1 || r.traits.includes('pedantic') ? '<g fill="none" stroke="#222" stroke-width="1.6"><circle cx="39" cy="51" r="7"/><circle cx="61" cy="51" r="7"/><path d="M46 51h8"/></g>' : ''
  const hats = ['', '', '<path d="M18 33h64v5H18zM30 10h40v24H30z" fill="#2c3230"/>', `<path d="M24 34a26 22 0 0 1 52 0h12v5H24z" fill="${coat}"/>`, ''][hat]!
  return `<svg viewBox="0 0 100 110" role="img" aria-label="Portrait of ${r.first} ${r.last}"><rect width="100" height="110" fill="#cfd6c6"/>${back}<path d="M10 110q2-27 40-27t40 27z" fill="${coat}"/><path d="M42 74h16v14q-8 6-16 0z" fill="${skin}"/><ellipse cx="50" cy="52" rx="23" ry="27" fill="${skin}"/>${beard}<path d="M27 47q0-23 23-23t23 23q-9-10-23-10t-23 10z" fill="${hair}"/><path d="${brows}" stroke="#2a2422" stroke-width="2.4" fill="none"/><circle cx="39" cy="51" r="2.4" fill="#1c1a19"/><circle cx="61" cy="51" r="2.4" fill="#1c1a19"/><path d="M50 52l-3 9h5" fill="none" stroke="#0004" stroke-width="1.6"/><path d="${mouth}" fill="none" stroke="#5a2a22" stroke-width="2.2" stroke-linecap="round"/>${old ? '<path d="M30 60q3 4 7 4M70 60q-3 4-7 4" fill="none" stroke="#0003" stroke-width="1.4"/>' : ''}${glasses}${hats}</svg>`
}
