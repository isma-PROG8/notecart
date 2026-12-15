import type { Request, Response } from 'express'
import { createItem, getAllItems } from '../services/items.service'

export function getItems(req: Request, res: Response) {
  const items = getAllItems()
  res.status(200).json(items)
}

export function addItem(req: Request, res: Response) {
  const { name, quantity, unit } = req.body ?? {}

  if (typeof name !== 'string' || name.trim() === '') {
    res.status(400).json({ error: 'El nombre es obligatorio.' })
    return
  }

  if (quantity !== undefined && (typeof quantity !== 'number' || quantity <= 0)) {
    res.status(400).json({ error: 'La cantidad debe ser un número mayor que 0.' })
    return
  }

  if (unit !== undefined && quantity === undefined) {
    res.status(400).json({ error: 'Si hay unidad, también tiene que haber cantidad.' })
    return
  }

  const newItem = createItem(name.trim(), quantity, unit)
  res.status(201).json(newItem)
}