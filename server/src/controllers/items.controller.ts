import type { Request, Response } from 'express'
import { getAllItems } from '../services/items.service'

export function getItems(req: Request, res: Response) {
  const items = getAllItems()
  res.status(200).json(items)
}