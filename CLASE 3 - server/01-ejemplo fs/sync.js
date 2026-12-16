import fs from "node:fs"

const contenido= 'Estoy aprendiendo FS de NODE'

fs.writeFileSync('./mensaje.txt', contenido)

console.log("Archivo creado Correctamente");
fs.appendFileSync('./mensaje.txt', "\nContenido agregado al archivo")

console.log("Agregamos más texto");

const contenidoLeido= fs.readFileSync('./mensaje.txt', 'utf-8')

console.log(contenidoLeido);


