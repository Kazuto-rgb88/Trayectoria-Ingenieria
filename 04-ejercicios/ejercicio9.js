/**
 * Ejercicio 9:
 * Crear un algoritmo que devuelva un array de objetos en base a pares
 */
let pares = [
    [1, {id: 1, name: "Juan"}],
    [2, {id: 2, name: "María"}],
    [3, {id: 3, name: "Pedro"}]
];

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

function paresArray(arr) {
    let objetos = [];
    for (idx in arr) { // usamos for porque necesitamos iterar elementos y sus índices.
        let par = arr[idx]; // idx es el indice del elemento en el array.
        objetos[idx] = par[1]; // el problema es que no cuenta con una propiedad de id.
        objetos[idx].id = par[0]; // esto es para poder acceder al id.
    }
    return objetos;
}

let resultado = paresArray(pares);
console.log(resultado);