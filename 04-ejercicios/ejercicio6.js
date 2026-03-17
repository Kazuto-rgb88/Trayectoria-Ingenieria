// Ejercicio 6.
// crear un algoritmo que devuelva la cantidad de números positivos de un array.
let numeros = [34, -15, 88, 2, -67, 43, -21, 0, 7, -3];

function cuantosPositivos(arr) {
    let cantidadPositivos = 0;
    for (let numero of arr) {
        if (numero > 0) {
            cantidadPositivos++;
        }
    }
    return cantidadPositivos;
}
let resultado = cuantosPositivos(numeros);
console.log("Cantidad de números positivos:", resultado); // Debería imprimir 5