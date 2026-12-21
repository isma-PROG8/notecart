import pool from '../config/db.js'
import { classifyItem } from './classification.service.js'
import type { Item, ItemChanges } from '../types/index.js'

const ITEM_COLUMNS = 'id, name, quantity, unit, checked, important, section'

export async function getAllItems(listId: string): Promise<Item[]> {
  const result = await pool.query<Item>(
    `SELECT ${ITEM_COLUMNS} FROM items WHERE list_id = $1 ORDER BY created_at`,
    [listId]
  )
  return result.rows
}

export async function createItem(listId: string, name: string, quantity?: number, unit?: string): Promise<Item> {
  const section = classifyItem(name, unit)
  const result = await pool.query<Item>(
    `INSERT INTO items (list_id, name, quantity, unit, section)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${ITEM_COLUMNS}`,
    [listId, name, quantity ?? null, unit ?? null, section]
  )
  return result.rows[0]
}

export async function updateItem(listId: string, id: string, changes: ItemChanges): Promise<Item | undefined> {
  const result = await pool.query<Item>(
    `UPDATE items
     SET checked = COALESCE($3, checked),
         important = COALESCE($4, important),
         section = COALESCE($5, section)
     WHERE id::text = $1 AND list_id = $2
     RETURNING ${ITEM_COLUMNS}`,
    [id, listId, changes.checked ?? null, changes.important ?? null, changes.section ?? null]
  )
  return result.rows[0]
}

export async function deleteItem(listId: string, id: string): Promise<boolean> {
  const result = await pool.query(
    'DELETE FROM items WHERE id::text = $1 AND list_id = $2',
    [id, listId]
  )
  return result.rowCount === 1
}

export async function clearItems(listId: string): Promise<void> {
  await pool.query('DELETE FROM items WHERE list_id = $1', [listId])
}