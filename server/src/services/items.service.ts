import type { Item } from '../types'
import { classifyItem } from './classification.service'

const items: Item[] = []

export function getAllItems(): Item[] {
  return items
}

export function createItem(name: string, quantity?: number, unit?: string): Item {
  const newItem: Item = {
    id: crypto.randomUUID(),
    name: name,
    quantity: quantity,
    unit: unit,
        section: classifyItem(name, unit),
    important: false,
    checked: false,
  }

  items.push(newItem)

  return newItem
}