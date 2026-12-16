import express from 'express'
import itemsRouter from './routes/items.routes'
import purchasesRouter from './routes/purchases.routes'

const app = express()

app.use(express.json())
app.use('/api/v1/items', itemsRouter)
app.use('/api/v1/items', itemsRouter)
app.use('/api/v1/purchases', purchasesRouter)

export default app