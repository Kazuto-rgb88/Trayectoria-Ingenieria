/**
 * Ejercicio 1: Valores Absolutos
 * Objetivo: Transformar un array de números (negativos y positivos) 
 * en una lista de solo valores positivos.
 */

function paraAbsoluto(arr) {
    // .map() crea un nuevo array aplicando la función Math.abs a cada elemento 'n'
    return arr.map(n => Math.abs(n));
}

const ns = [-2, 3, 5, -15];
const absolutos = paraAbsoluto(ns);

console.log("Array original:", ns);
console.log("Array transformado:", absolutos); 

// Verificación de integridad: ¿El original sigue intacto?
// Esto es clave en ciberseguridad: no mutar datos que no debes.