import type { Request, Response } from 'express'
import { createPurchase, getAllPurchases } from '../services/purchases.service.js'

export async function getPurchases(req: Request, res: Response) {
  const purchases = await getAllPurchases()
  res.status(200).json(purchases)
}

export async function finishPurchase(req: Request, res: Response) {
  const newPurchase = await createPurchase()

  if (newPurchase === undefined) {
    res.status(400).json({ error: 'La lista está vacía, no hay ninguna compra que guardar.' })
    return
  }

  res.status(201).json(newPurchase)
}