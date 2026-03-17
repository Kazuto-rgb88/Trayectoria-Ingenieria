/**
 * Ejercicio 8: crear un algoritmo que tome un array de objetos y devuelva un array de pares.
 */
let array = [{
    id: 1,
    name: "Juan"
}, {
    id: 2,
    name: "María"
}, {
    id: 3,
    name: "Pedro"
}];

let pares = [
    [1, {id: 1, name: "Juan"}],
    [2, {id: 2, name: "María"}],
    [3, {id: 3, name: "Pedro"}]
]
function arrayApares(arr) {
    let parejas = [];
    for (idx in arr) { // usamos for porque necesitamos iterar elementos y sus índices.
        let elemento = arr[idx]; // idx es el indice del elemento en el array.
        parejas[idx] = [elemento.id, elemento];
    }
    return parejas;
}
let resultado = arrayApares(array);
console.log("Array de pares:", resultado);
// un par es un array con dos elementos: el primero es el id y el segundo es el objeto completo.