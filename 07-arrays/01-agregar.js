const letras = ['a', 'b'];

letras.push('c', 'd') // permite agregar elementos a un array al final
letras.unshift('y', 'z') // permite agregar elementos a un array al inicio

letras.splice(2, 0, 1, 2)

console.log(letras);
// para eliminar elementos.
const numeros = [1, 2, 3, 4, 5]

const final = numeros.pop() // permite eliminar el último elemento de un array y también asignarle a una variable
console.log(final, numeros);
// para eliminar el primer elemento.
const comienzo = numeros.shift // esto es para eliminar desde el comienzo
// para eliminar elementos entre un array.
numeros.splice(0, 1);
console.log(numeros);