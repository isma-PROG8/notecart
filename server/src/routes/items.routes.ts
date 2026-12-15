import { Router } from 'express'
import { addItem, editItem, getItems } from '../controllers/items.controller'

const itemsRouter = Router()

itemsRouter.get('/', getItems)
itemsRouter.post('/', addItem)
itemsRouter.patch('/:id', editItem)

export default itemsRouter