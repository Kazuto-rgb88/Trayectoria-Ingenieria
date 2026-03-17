const letras = ['a', 'b', 'c', 'd'];

console.log(letras.indexOf('c'));
console.log(letras.indexOf(1));
console.log(letras.lastindexOf(1));
// arrow functions
const hola = (mensaje, parametro2) => {
    // las fat arrow function son anónimas.
    // su nombre está en la variable
    return mensaje + 'Hola mundo'
}

const resultado = hola('Chanchito feliz');
console.log(resultado);