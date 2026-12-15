import express from 'express'
import itemsRouter from './routes/items.routes'

const app = express()

app.use(express.json())

app.use('/api/v1/items', itemsRouter)

export default app