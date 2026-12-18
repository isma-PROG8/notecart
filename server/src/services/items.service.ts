import pool from '../config/db.js'
import { classifyItem } from './classification.service.js'
import type { Item, ItemChanges } from '../types/index.js'

const ITEM_COLUMNS = 'id, name, quantity, unit, checked, important, section'

export async function getAllItems(): Promise<Item[]> {
  const result = await pool.query<Item>(
    `SELECT ${ITEM_COLUMNS} FROM items ORDER BY created_at`
  )
  return result.rows
}

export async function createItem(name: string, quantity?: number, unit?: string): Promise<Item> {
  const section = classifyItem(name, unit)
  const result = await pool.query<Item>(
    `INSERT INTO items (name, quantity, unit, section)
     VALUES ($1, $2, $3, $4)
     RETURNING ${ITEM_COLUMNS}`,
    [name, quantity ?? null, unit ?? null, section]
  )
  return result.rows[0]
}

export async function updateItem(id: string, changes: ItemChanges): Promise<Item | undefined> {
  const result = await pool.query<Item>(
    `UPDATE items
     SET checked = COALESCE($2, checked),
         important = COALESCE($3, important),
         section = COALESCE($4, section)
     WHERE id::text = $1
     RETURNING ${ITEM_COLUMNS}`,
    [id, changes.checked ?? null, changes.important ?? null, changes.section ?? null]
  )
  return result.rows[0]
}

export async function deleteItem(id: string): Promise<boolean> {
  const result = await pool.query('DELETE FROM items WHERE id::text = $1', [id])
  return result.rowCount === 1
}

export async function clearItems(): Promise<void> {
  await pool.query('DELETE FROM items')
}