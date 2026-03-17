/**
 * Ejercicio 3:
 * Indice validar que no sea cero y que el elemento exista en el array
 */
function getByIx (arr, ix) {
    if (ix < 0 || ix >= arr.length) {
        return "Índice fuera de rango";
    } else {
        return arr[ix];
    }
    let resultado = getByIx([10, 20, 30, 40, 50], 2);
    console.log(resultado); // Debería imprimir 30
    // Debería retornar el elemento en la posición ix del array arr
}