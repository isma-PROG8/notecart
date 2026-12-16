import type { Purchase } from '../types'
import { clearItems, getAllItems } from './items.service'

const purchases: Purchase[] = []

export function getAllPurchases(): Purchase[] {
  return purchases
}

export function createPurchase(): Purchase | undefined {
  const currentItems = getAllItems()

  if (currentItems.length === 0) {
    return undefined
  }

  const newPurchase: Purchase = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    items: [...currentItems],
  }

  purchases.unshift(newPurchase)
  clearItems()

  return newPurchase
}