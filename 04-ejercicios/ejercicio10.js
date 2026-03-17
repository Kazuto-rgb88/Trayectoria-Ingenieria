// Último ejercicio
/** Ejercicio 10:
 * crear un array de longitud N, y que sus elementos sean de 1 hasta N.
*/
let longitud = 7; // Puedes cambiar este valor para probar con diferentes longitudes

function crearArrayDeLongitudN(n) {
    if (n <= 0) {
        return [], "La longitud debe ser un número positivo.";
    }
    let array = [];
    for (let i = 0; i < n; i++) {
        array[i] = i + 1;
    }
    return array;
}
let resultado = crearArrayDeLongitudN(longitud);
console.log(resultado); // Debería mostrar: [1, 2, 3, 4, 5, 6, 7] si N es 7