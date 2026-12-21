import type { Request, Response } from 'express'
import { VALID_SECTIONS } from '../config/sections.js'
import { createItem, deleteItem, getAllItems, updateItem } from '../services/items.service.js'

export async function getItems(req: Request, res: Response) {
  const listId = res.locals.listId
  const items = await getAllItems(listId)
  res.status(200).json(items)
}

export async function addItem(req: Request, res: Response) {
  const listId = res.locals.listId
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

  const newItem = await createItem(listId, name.trim(), quantity, unit)
  res.status(201).json(newItem)
}

export async function editItem(req: Request<{ id: string }>, res: Response) {
  const listId = res.locals.listId
  const { checked, important, section } = req.body ?? {}

  if (checked === undefined && important === undefined && section === undefined) {
    res.status(400).json({ error: 'No hay ningún cambio que hacer.' })
    return
  }

  if (checked !== undefined && typeof checked !== 'boolean') {
    res.status(400).json({ error: 'El campo checked debe ser true o false.' })
    return
  }

  if (important !== undefined && typeof important !== 'boolean') {
    res.status(400).json({ error: 'El campo important debe ser true o false.' })
    return
  }

  if (section !== undefined && !VALID_SECTIONS.includes(section)) {
    res.status(400).json({ error: 'Esa sección no existe.' })
    return
  }

  const updatedItem = await updateItem(listId, req.params.id, { checked, important, section })

  if (updatedItem === undefined) {
    res.status(404).json({ error: 'No se ha encontrado el producto.' })
    return
  }

  res.status(200).json(updatedItem)
}

export async function removeItem(req: Request<{ id: string }>, res: Response) {
  const listId = res.locals.listId
  const deleted = await deleteItem(listId, req.params.id)

  if (!deleted) {
    res.status(404).json({ error: 'No se ha encontrado el producto.' })
    return
  }

  res.status(204).send()
}