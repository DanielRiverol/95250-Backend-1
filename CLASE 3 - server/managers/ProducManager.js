import fs from 'fs/promises';
import path from 'node:path'

export class ProductManager {
    constructor(filePath) {
        this.filePath = path.resolve(import.meta.dirname, filePath);
        // c://MisDocuemtos/Coder/95250/calse3/sever/data/productsc.json 
    }

    async #readFile() {
        // TODO: Leer el archivo JSON y parsearlo (devolver [] si no existe)
        try {
            const data = await fs.readFile(this.filePath, "utf-8")
            return JSON.parse(data)
        } catch (error) {
            if (error.code === "ENOENT") {
                await this.#writeFile([])
                return []
            }
            throw error
        }
    }

    async #writeFile(products) {
        // TODO: Guardar el arreglo de productos en el archivo JSON
        await fs.writeFile(this.filePath, JSON.stringify(products, null, 2), "utf-8")
    }

    async create({ name, price, stock = 0 }) {
        // TODO: Leer productos, agregar el nuevo con ID y guardar
        const products = await this.#readFile()
        const newProduct = {
            id: Date.now(),
            name,
            price,
            stock
        }
        products.push(newProduct)
        await this.#writeFile(products)
        return newProduct
    }

    async getAll() {
        // TODO: Devolver todos los productos
        return await this.#readFile()
    }

    async getById(id) {
        // TODO: Buscar y devolver un producto por ID (o null si no existe)
        const products = await this.#readFile()
        return products.find(p => p.id === id || null)

    }

    async update(id, updates) {
        // TODO: Buscar por ID, actualizar sus campos y guardar (o null si no existe)
        const products = await this.#readFile()
        const index = products.findIndex(p => p.id === id)
        if (index === -1) return null

        products[index] = { ...products[index], ...updates, id }
        // const personaje= {id:1,name:"juan",apellido:"lopez"}
        // const personaje2= {...personaje, name;"ruben"}
        await this.#writeFile(products)
        return products[index]
    }

    async delete(id) {
        // TODO: Filtrar el producto por ID, guardar y devolver true/false
        const products = await this.#readFile();
        const filtered = products.filter((p) => p.id !== id);

        if (filtered.length === products.length) return false;

        await this.#writeFile(filtered);
        return true;
    }
}