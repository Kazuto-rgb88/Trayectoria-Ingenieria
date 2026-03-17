// declaración de funciones
function suma(a, b) {
    return a + b;
}
/**
 * función anónima.
 * function () {
 *      console.log('función anónima)
 * }
 */
// expresión de funciones
let resta = function () { // expresion de función anónima
    console.log('restando');
}
const multiplica = function multi() {
    console.log('multiplicando')
} // name function expression
let divide = () => { // siempre anónima
    console.log('dividiendo')
}

// Declaración: function nombre() {} tienen hoisting, puedes usarlas antes de definirlas
// Expresión: const nombre = function () {} más seguras, no tienen hoisting