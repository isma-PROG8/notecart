import type { NextFunction, Request, Response } from 'express'

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ error: 'Esta ruta no existe.' })
}

export function errorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  console.error(error)

  if (error instanceof SyntaxError) {
    res.status(400).json({ error: 'El JSON enviado no es válido.' })
    return
  }

  res.status(500).json({ error: 'Ha ocurrido un error en el servidor.' })
}