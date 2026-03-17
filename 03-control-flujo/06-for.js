// hoy vamos a aprender a usar el loop "for"
// la estructura "for" nos permite repetir un bloque de código un número determinado de veces, controlando la inicialización, condición y actualización en una sola línea
// vamos a ver como se hace con un ejemplo 
/*let i = 2;
while (i < 2) {
    if (i % 2 === 0) {
        console.log("Número par", i);
    }
    i++;
}*/
for (let i = 2; i < 2; i++) {
    if (i % 2 === 0) {
        console.log("Número par", i);
    }
}
// en este ejemplo, el loop "for" inicializa la variable "i" en 2, verifica si "i" es menor que 2, y luego incrementa "i" en 1 en cada iteración
// la estructura del "for" es la siguiente:

// for (inicialización; condición; actualización) {
//     // código a ejecutar en cada iteración
// }
// no te olvides de que puedes usar "break" y "continue" dentro de un loop "for" para controlar el flujo de ejecución
// "break" termina el loop por completo, mientras que "continue" salta a la siguiente iteración
