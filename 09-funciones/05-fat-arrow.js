// fat arrow functions no tienen arguments ni tienen arguments, no tienen this.
const suma = (a, b) => {
    return Array.from(arguments).reduce((acc, el) => acc + el)
    /*let total = 0;
    for (let valor of arguments) {
        total += valor; // total = total + valor
    }*/

}
console.log(suma(1, 2, 3, 4));

/**
 * EJEMPLO 1: LA TRANSFORMACIÓN
 * Queremos una función que reciba un nombre y devuelva un saludo.
 */

// Forma antigua (Expresión de función)
const saludarAntiguo = function(nombre) {
    return "Hola " + nombre;
};

// Forma moderna (Arrow Function con retorno implícito)
// Como solo es una línea, quitamos las llaves {} y el return.
const saludarModerno = nombre => "Hola " + nombre;

console.log(saludarModerno("Nico"));


/**
 * EJEMPLO 2: EL REEMPLAZO DE 'ARGUMENTS'
 * Queremos sumar una cantidad indeterminada de números.
 * Usamos el operador REST (...args) que es un Array de verdad.
 */

const sumarTodo = (...numeros) => {
    // Aquí 'numeros' ya es un Array, no necesitamos Array.from
    return numeros.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
};

console.log("Suma total:", sumarTodo(10, 20, 30, 40));


/**
 * EJEMPLO 3: APLICACIÓN REAL (Filtrar datos)
 * Imagina que quieres obtener solo los números mayores a 25.
 */

const edades = [18, 33, 25, 13, 40];

// La flecha brilla en los métodos de arrays
const mayores = edades.filter(edad => edad > 25);

console.log("Mayores de 25:", mayores);