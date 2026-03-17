let arr1 = [1, 2];
let arr2 = [5, 6];

let arr3 = [...arr1];
let arr4 = [...arr3];
arr3.pop();
console.log(arr3, arr4);
// join
let nombres = ['Nicolas', 'Chanchito', 'Felipe'];
let mensaje = nombres.join(', ');
console.log(mensaje);

/**
 * let saludo = "Hola mundo desde Pr";
let dividido = saludo.split(" ");
console.log(dividido.join('-'));
// ordenando arrays
let numeros = [15, 10, -3]

numeros.sort();
numeros.reverse();
 */
let letras = ['z', 'a', 'd'];
letras.sort((a, b) => {
    /**
 * a antes que b => -1
 * b antes que a => 1
 * si son iguales => 0
 */
let alower = a.toLowerCase();
let blower = b.toLowerCase();
if (alower < blower) {
    return -1
}
if (alower > blower) {
    return 1
}
return 0;
});

console.log(letras);

let usuarios = [
    {edad: 15, nombre: 'Felipe'},
    {edad: 25, nombre: 'Nicolas'},
    {edad: 14, nombre: 'Poli'},
];

usuarios.sort((a, b) =>{
    if (a.edad < b.edad) {
        return -1;
    }
    if (a.edad > b.edad) {
        return 1;
    }
    return 0;
})
