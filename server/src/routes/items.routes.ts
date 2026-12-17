import { Router } from 'express'
import { addItem, editItem, getItems, removeItem } from '../controllers/items.controller.js'

const itemsRouter = Router()

itemsRouter.get('/', getItems)
itemsRouter.post('/', addItem)
itemsRouter.patch('/:id', editItem)
itemsRouter.delete('/:id', removeItem)

export default itemsRouter