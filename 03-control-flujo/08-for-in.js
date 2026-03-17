// vamos a aprender a usar el loop "for...in
// el loop "for...in" nos permite iterar sobre las propiedades enumerables de un objeto
// es posible que no sepamos las propiedades de un objeto, por eso usamos "for...in" para recorrerlas
 /* Objetivo: Recorrer las propiedades de un objeto y mostrar sus valores.
 */

// 1. Definimos el objeto (nuestra base de datos local)
const persona = {
    nombre: "Juan",
    edad: 30,
    ciudad: "Madrid"
};

console.log("--- Iniciando escaneo del objeto ---");

/**
 * 2. El bucle For...In
 * 'prop' actuará como la llave (nombre, edad, ciudad)
 * 'persona[prop]' buscará el valor asociado a esa llave
 */
for (const prop in persona) {
    // Es vital usar la coma o concatenación para que Brave lo muestre bien
    console.log("Propiedad: " + prop + " | Valor: " + persona[prop]);
}

console.log("--- Escaneo finalizado ---");

// Sello de la casa
console.log("\nCopyright 2025");
console.log("holamundo.io");
// en este ejemplo, el loop "for...in" recorre todas las propiedades del objeto "persona" y las imprime junto con sus valores
// la estructura del "for...in" es la siguiente:
// for (variable in objeto) {
//     // código a ejecutar en cada iteración
// }
// ahora vamos a ver como podemos acceder a los números en orden del array
// si vamos a acceder a los indices de un array es mejor usar "for...of" que "for...in"