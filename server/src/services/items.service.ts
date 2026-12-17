import type { Item, ItemChanges } from '../types/index.js'
import { classifyItem } from './classification.service.js'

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

export function updateItem(id: string, changes: ItemChanges): Item | undefined {
  const item = items.find(function (currentItem) {
    return currentItem.id === id
  })

  if (item === undefined) {
    return undefined
  }

  if (changes.checked !== undefined) {
    item.checked = changes.checked
  }

  if (changes.important !== undefined) {
    item.important = changes.important
  }

  if (changes.section !== undefined) {
    item.section = changes.section
  }

  return item
}

export function deleteItem(id: string): boolean {
  const index = items.findIndex(function (currentItem) {
    return currentItem.id === id
  })

  if (index === -1) {
    return false
  }

  items.splice(index, 1)
  return true
}

export function clearItems(): void {
  items.splice(0, items.length)
}