import express from 'express'
import itemsRouter from './routes/items.routes.js'
import purchasesRouter from './routes/purchases.routes.js'
import { errorHandler, notFoundHandler } from './middlewares/errorHandlers.js'
import listsRouter from './routes/lists.routes.js'
import { loadList } from './middlewares/loadList.js'

const app = express()

app.use(express.json())

app.use('/api/v1/lists', listsRouter)
app.use('/api/v1/lists/:code/items', loadList, itemsRouter)
app.use('/api/v1/lists/:code/purchases', loadList, purchasesRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export default app