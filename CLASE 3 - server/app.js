import express from 'express'
import { envs } from './config/envs.config.js'
import productsRouter from './routes/products.router.js'
const app = express()

// settings
const PORT = envs.port

// TODO: Configurar el middleware para parsear JSON en req.body
app.use(express.json())

// TODO: Montar el router de productos en '/api/products'
app.use('/api/products', productsRouter)
app.get('/',(req, res)=>{
    res.json({message:" Estamos en la pagina de inicio"})
})

// TODO: Levantar el servidor escuchando en PORT
app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT} `))

