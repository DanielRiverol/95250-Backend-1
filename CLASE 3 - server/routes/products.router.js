import { Router } from 'express';
import { ProductManager } from '../managers/ProducManager.js';

const router = Router();
const manager = new ProductManager('../data/products.json');

// GET /api/products - Obtener todos los productos
router.get('/', async (req, res) => {
    // TODO: Obtener y devolver todos los productos
    try {
        const products = await manager.getAll()
        res.status(200).json({ status: "success", payload: products })
    } catch (error) {
        res.status(500).json({ status: "error", message: "error al obtener los productos", e: error.message })
    }
});

// GET /api/products/:id - Obtener un producto por ID
router.get('/:id', async (req, res) => {
    // TODO: Buscar producto por ID (404 si no existe)
});

// POST /api/products - Crear un producto
router.post('/', async (req, res) => {
    // TODO: Validar datos, crear producto y devolver 201
    try {
        const { name, price, stock } = req.body
        //TODO: validar si me llegan lod datos
        const newProduct = await manager.create({
            name,
            price: Number(price),
            stock: stock !== undefined ? Number(stock) : 0
        })

        res.status(201).json({ status: 'success', payload: newProduct })

    } catch (error) {
        res.status(500).json({ status: "error", message: "error al al crear el prodcuto", e: error.message })
    }
});

// PUT /api/products/:id - Actualizar un producto
router.put('/:id', async (req, res) => {
    // TODO: Actualizar producto por ID (404 si no existe)
});

// DELETE /api/products/:id - Eliminar un producto
router.delete('/:id', async (req, res) => {
    // TODO: Eliminar producto por ID y devolver 204 (404 si no existe)
});

export default router;