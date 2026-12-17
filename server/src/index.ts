import app from './app.js'

const PORT = 3000

app.listen(PORT, function () {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})