import { Router } from 'express'
import { addList, getList } from '../controllers/lists.controller.js'

const router = Router()

router.post('/', addList)
router.get('/:code', getList)

export default router