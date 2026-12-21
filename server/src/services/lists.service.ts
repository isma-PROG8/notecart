import pool from '../config/db.js'
import { generateCode } from '../utils/generateCode.js'

export async function createList(): Promise<string> {
  const code = generateCode()
  await pool.query('INSERT INTO lists (code) VALUES ($1)', [code])
  return code
}

export async function getListId(code: string): Promise<string | undefined> {
  const result = await pool.query<{ id: string }>(
    'SELECT id FROM lists WHERE code = $1',
    [code]
  )
  return result.rows[0]?.id
}