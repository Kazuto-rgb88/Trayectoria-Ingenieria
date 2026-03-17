// ahora vamos con el loop "for...of"
// el loop "for...of" nos permite iterar sobre elementos de objetos iterables como arrays, strings, maps, sets, entre otros
// veamos un ejemplo con un array
const frutas = ["manzana", "banana", "cereza"];
for (const fruta of frutas) {
    console.log("Fruta:", fruta);
}
// es mucho más fácil usar un for..of cuando queremos recorrer todos los elementos de un array o string
// también podemos usar "break" y "continue" dentro de un loop "for...of"
// también podemos usar por ejemplo while pero es más apropiado usar for...of en estos casos.
let i = 0;
while (i < frutas.length) {
    console.log("Fruta:", frutas[i]);
    i++;
}