// vamos a aprender hoy sobre el loop "do while"
// la estructura "do while" nos permite ejecutar un bloque de código al menos una vez y luego repetirlo mientras se cumpla una condición
let i = 0;
while (i < 10) {
    if (i % 2 === 0) {
        console.log("Número par", i);
    }
    i++;
}
do {
    if (i % 2 === 0) {
        console.log("Número par en do while", i);
    }
} while (i < 10);
// la sintaxis básica es la siguiente:
// do {
//     // código a ejecutar
// } while (condición);