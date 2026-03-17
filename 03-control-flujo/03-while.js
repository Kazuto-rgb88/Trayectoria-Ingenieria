// habrán momentos donde queremos realizar una acción más de una vez
// para eso usamos la estructura de control "while" ósea los loops/ciclos
// la estructura "while" nos permite ejecutar un bloque de código mientras se cumpla una condición
/**
 * existen cinco tipos de loops en JavaScript:
 * 1. while
 * 2. do while
 * 3. for
 * 4. for in
 * 5. for of
 * how vamos a ver el primero: while
 * vamos a verlo con un ejemplo:
 */
// cuales son los números pares del 1 al 10, el loop de while se escribe así:
/**
 * while (condición) {
 *   // código a ejecutar mientras la condición sea verdadera
 * }
 */
let i = 0; // inicializamos una variable i en 0
while (i < 10) { // mientras i sea menor o igual a 10
    i++; // incrementamos i en 1
    console.log(i); // imprimimos el valor de i
} 

console.log("Fin del ciclo while"); // cuando i sea mayor a 10, se sale del ciclo y se imprime "Fin del ciclo while"
// en este caso, el ciclo se ejecutará 10 veces, imprimiendo los números del 1 al 10 en la consola
// es importante tener en cuenta que si la condición nunca se cumple, el ciclo nunca se ejecutará
// y si la condición siempre se cumple, el ciclo se ejecutará infinitamente, lo que puede causar que el programa se bloquee
// por eso es importante asegurarse de que la condición eventualmente se vuelva falsa dentro del ciclo

while (i < 20) {
    if (i % 2 === 0) { // si i es par
        console.log("Número par", i); // imprimimos el número par
    }
    i++; // incrementamos i en 1
}
// en este caso, el ciclo continuará ejecutándose hasta que i sea mayor o igual a 20
// y dentro del ciclo, usamos una estructura if para verificar si i es par
// si i es par, imprimimos el número par en la consola