/**
 * Ejercicio 5:
 * crear un algoritmo que imprima el menor valor y el mayor valor de un array de números
 */
let numeros = [34, 15, 88, 2, -67, 43, -21];

function encontrarMayorYMenor(arr) {
    let menor = arr[0];
    let mayor = arr[0];
    for (numero of arr) {
        menor = menor < numero ? menor : numero;
        mayor = mayor > numero ? mayor : numero;
    }
    return [menor, mayor];
}
let resultado = encontrarMayorYMenor(numeros);
console.log("Mayor valor:", resultado[1]); // Debería imprimir 88
console.log("Menor valor:", resultado[0]); // Debería imprimir -67
// un dato curioso: también se puede hacer con Math.min y Math.max.
// por cierto este ejercicio es una práctica de entrevista de trabajo :)