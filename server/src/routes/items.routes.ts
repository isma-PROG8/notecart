import { Router } from 'express'
import { addItem, getItems } from '../controllers/items.controller'

const itemsRouter = Router()

itemsRouter.get('/', getItems)
itemsRouter.post('/', addItem)

export default itemsRouter