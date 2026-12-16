import { Router } from 'express'
import { finishPurchase, getPurchases } from '../controllers/purchases.controller'

const purchasesRouter = Router()

purchasesRouter.get('/', getPurchases)
purchasesRouter.post('/', finishPurchase)

export default purchasesRouter