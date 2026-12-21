import type { Request, Response } from 'express'
import { createPurchase, getAllPurchases } from '../services/purchases.service.js'

export async function getPurchases(req: Request, res: Response) {
  const listId = res.locals.listId
  const purchases = await getAllPurchases(listId)
  res.status(200).json(purchases)
}

export async function finishPurchase(req: Request, res: Response) {
  const listId = res.locals.listId
  const newPurchase = await createPurchase(listId)

  if (newPurchase === undefined) {
    res.status(400).json({ error: 'La lista está vacía, no hay ninguna compra que guardar.' })
    return
  }

  res.status(201).json(newPurchase)
}