let PrecioDeProducto = 150;
let Descuento = 20; // en porcentaje
let PrecioFinal = PrecioDeProducto - (PrecioDeProducto * Descuento / 100);
console.log("El precio final del producto es: " + PrecioFinal); // el resultado es 120
/**
 * let PrecioDeProductoA = 150;
 * let PrecioDeProductoB = 200;
 * comparación de precios
 * if (PrecioDeProductoA < PrecioDeProductoB) {
 *  return "El producto A es más barato";
 * } else {
 *  return "El producto B es más barato";
 * }
 * console.log(comparación de precios);
 */
/**
 * EJERCICIO 1: COMPARAR PRECIOS
 * Objetivo: Utilizar operadores de comparación para obtener booleanos.
 */
// 1. Definimos los precios de las tiendas
const precioA = 150;
const precioB = 130;

// 2. ¿Es el precio de la tienda 'a' mayor al de la tienda 'b'?
// El operador '>' compara y devuelve true o false automáticamente.
console.log(precioA > precioB); // Salida esperada: true

// 3. ¿Son los precios iguales?
// El operador '==' (o '===' para ser más estrictos) compara igualdad.
console.log(precioA === precioB); // Salida esperada: false

// Sello de la casa solicitado
console.log("\nCopyright 2025");
console.log("holamundo.io");