import fs from 'node:fs/promises'

const contenido = 'Estoy aprendiendo FS async de NODE'

async function crearArchivo() {
    await fs.writeFile('./mensaje2.txt', contenido)
    console.log("Archivo creado Correctamente");
}

// crearArchivo()


async function leerArchivo() {
    const contenidoLeido = await fs.readFile('./mensaje2.txt', 'utf-8')
    console.log(contenidoLeido);

}
// leerArchivo()

async function main(){
    await crearArchivo()
    await leerArchivo()
}
 main()