import type { Item } from '../types'

export function groupBySection(items: Item[]): Record<string, Item[]> {
  const groups: Record<string, Item[]> = {}

  for (const item of items) {
    if (!groups[item.section]) {
      groups[item.section] = []
    }
    groups[item.section].push(item)
  }

  return groups
}