import { yearsBetween } from '../calendar'
import type { Member } from '../family'
import { getBlock } from '../family'
import { hash2, namespace, unit2 } from '../hash'
import { BLOCK } from '../partition'
import type { AvatarSpec } from './avatar'

const NS = namespace('portrait')
const VEIL: Record<string, number> = {
  arabic: 0.5,
  hausa: 0.5,
  malay: 0.55,
  indonesian: 0.5,
  persian: 0.45,
  turkish: 0.25,
  urdu: 0.35,
  bengaliM: 0.32,
  westafrican: 0.18,
}

/** Which profile photo someone was using on a day, and how they looked in it. */
export function portraitOn(
  m: Member,
  day: number,
  pet?: { species: string; coat: number },
): AvatarSpec {
  const every = 260 + (hash2(NS, m.slot, 1) % 900)
  const shot = Math.max(0, Math.floor((day - m.joined) / every))
  const taken = m.joined + shot * every
  const u = unit2(NS, m.slot, 10 + shot)
  const base = Math.floor(m.slot / BLOCK)
  const parents = m.parents
    ? m.parents.filter((r) => r >= 0).map((r) => getBlock(base).members[r].slot)
    : []
  let kind: AvatarSpec['kind'] = 'face'
  if (u < 0.045)
    kind =
      pet && (pet.species === 'dog' || pet.species === 'cat')
        ? pet.species
        : (['sunset', 'mountain', 'sea', 'letter', 'flower', 'face', 'face', 'face'] as const)[
            m.slot % 8
          ]
  else if (u < 0.06) kind = 'sunset'
  else if (u < 0.073) kind = 'mountain'
  else if (u < 0.085) kind = 'sea'
  else if (u < 0.097) kind = 'flower'
  else if (u < 0.107) kind = 'letter'
  const veil = m.gender === 1 && unit2(NS, m.slot, 2) < (VEIL[m.culture] ?? 0)
  const turban = m.culture === 'punjabi' && m.gender === 0 && unit2(NS, m.slot, 3) < 0.4
  return {
    seed: m.slot,
    shot,
    age: yearsBetween(m.birth, taken),
    gender: m.gender,
    skin: Math.round(m.skin * 100) / 100,
    hair: Math.round(m.hair * 100) / 100,
    kin: parents,
    wrap: veil ? 'scarf' : turban ? 'turban' : 'none',
    kind,
    letter: m.first.charAt(0),
    coat: pet?.coat,
  }
}
