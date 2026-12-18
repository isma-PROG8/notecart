import pool from '../config/db.js'
import { getAllItems, clearItems } from './items.service.js'
import type { Purchase } from '../types/index.js'

export async function getAllPurchases(): Promise<Purchase[]> {
  const result = await pool.query<Purchase>(
    'SELECT id, date, items FROM purchases ORDER BY date DESC'
  )
  return result.rows
}

export async function createPurchase(): Promise<Purchase | undefined> {
  const currentItems = await getAllItems()

  if (currentItems.length === 0) {
    return undefined
  }

  const result = await pool.query<Purchase>(
    'INSERT INTO purchases (items) VALUES ($1) RETURNING id, date, items',
    [JSON.stringify(currentItems)]
  )

  await clearItems()

  return result.rows[0]
}