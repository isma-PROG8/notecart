import type { Request, Response } from 'express'
import { createList, getListId } from '../services/lists.service.js'

export async function addList(req: Request, res: Response) {
  const code = await createList()
  res.status(201).json({ code })
}

export async function getList(req: Request<{ code: string }>, res: Response) {
  const code = req.params.code.toUpperCase()
  const listId = await getListId(code)

  if (!listId) {
    res.status(404).json({ error: 'No existe ninguna lista con ese código.' })
    return
  }

  res.json({ code })
}