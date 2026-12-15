import { Router } from 'express'
import { getItems } from '../controllers/items.controller'

const itemsRouter = Router()

itemsRouter.get('/', getItems)

export default itemsRouter