import type { Request, Response, NextFunction } from 'express'
import { getListId } from '../services/lists.service.js'

export async function loadList(req: Request<{ code: string }>, res: Response, next: NextFunction) {
  const code = req.params.code.toUpperCase()
  const listId = await getListId(code)

  if (!listId) {
    res.status(404).json({ error: 'No existe ninguna lista con ese código.' })
    return
  }

  res.locals.listId = listId
  next()
}