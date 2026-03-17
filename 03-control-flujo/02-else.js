// vamos a copiar y pegar lo que vimos en el archivo "01-if.js"
// hoy vamos a aprender a usar la estructura de control "if-else"
// la estructura "if-else" nos permite ejecutar un bloque de código si se cumple una condición
// y otro bloque de código si no se cumple la condición
// la sintaxis básica es la siguiente:
/*
if (condición) {
    // código a ejecutar si la condición es verdadera 
    expresion
} else {
    // código a ejecutar si la condición es falsa
    expresion
} no olvides que la tabulación es importante en la lectura del código
*/
// ejemplo 1: 
     
let edad = 28;

if (edad > 17) {
    console.log("Eres mayor de edad"); // pero si quisieramos agregar una condición extra debemos usar otro else-if
} else if (edad > 13) {
    console.log("Eres un adolescente");
} else {
    console.log("Eres menor de edad");
} // en este caso, como la edad es 25, se ejecutará el primer bloque de código y se imprimirá "Eres mayor de edad" en la consola.
// lo que pasa es que las evaluaciones se realizan de arriba hacia abajo, por lo que al cumplirse la primera condición, no se evalúan las demás, serán ignoradas.