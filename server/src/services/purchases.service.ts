import pool from '../config/db.js'
import { getAllItems, clearItems } from './items.service.js'
import type { Purchase } from '../types/index.js'

export async function getAllPurchases(listId: string): Promise<Purchase[]> {
  const result = await pool.query<Purchase>(
    'SELECT id, date, items FROM purchases WHERE list_id = $1 ORDER BY date DESC',
    [listId]
  )
  return result.rows
}

export async function createPurchase(listId: string): Promise<Purchase | undefined> {
  const currentItems = await getAllItems(listId)

  if (currentItems.length === 0) {
    return undefined
  }

  const result = await pool.query<Purchase>(
    'INSERT INTO purchases (list_id, items) VALUES ($1, $2) RETURNING id, date, items',
    [listId, JSON.stringify(currentItems)]
  )

  await clearItems(listId)

  return result.rows[0]
}