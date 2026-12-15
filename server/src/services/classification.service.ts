import { SECTION_KEYWORDS } from '../config/sections'
import { normalizeText } from '../utils/normalizeText'

const DEFAULT_SECTION = 'Otros'
const CANS_SECTION = 'Latas y conservas'
const CANS_UNIT = 'latas'
const SECTIONS_WITH_OWN_CANS = ['Bebidas', 'Mascotas']

export function classifyItem(name: string, unit?: string): string {
  const normalizedName = normalizeText(name)

  let bestSection = DEFAULT_SECTION
  let bestPosition = -1
  let bestLength = 0

  for (const section in SECTION_KEYWORDS) {
    for (const keyword of SECTION_KEYWORDS[section]) {
      const normalizedKeyword = normalizeText(keyword)
      const position = normalizedName.indexOf(normalizedKeyword)

      if (position === -1) {
        continue
      }

      const isEarlier = bestPosition === -1 || position < bestPosition
      const isSamePositionButLonger = position === bestPosition && normalizedKeyword.length > bestLength

      if (isEarlier || isSamePositionButLonger) {
        bestSection = section
        bestPosition = position
        bestLength = normalizedKeyword.length
      }
    }
  }

  if (unit === CANS_UNIT && !SECTIONS_WITH_OWN_CANS.includes(bestSection)) {
    return CANS_SECTION
  }

  return bestSection
}
