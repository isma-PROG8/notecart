import express from 'express'
import itemsRouter from './routes/items.routes'
import purchasesRouter from './routes/purchases.routes'
import { errorHandler, notFoundHandler } from './middlewares/errorHandlers'

const app = express()

app.use(express.json())
app.use('/api/v1/items', itemsRouter)
app.use('/api/v1/items', itemsRouter)
app.use('/api/v1/purchases', purchasesRouter)
app.use(notFoundHandler)
app.use(errorHandler)

export default app