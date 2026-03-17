/*let pasesJugador = null;

function iniciarJuego(pases) {
    pasesJugador = pases;
    console.log("Juego iniciado con " + pasesJugador + " pases.");
}
Esto está mal porque la variable pasesJugador debe ser global para que la función pueda modificarla correctamente. Además, la función debe recibir un parámetro para inicializar los pases del jugador.
/**
 * EJERCICIO 2: INICIO DE JUEGO
 * En este archivo definimos una variable global y una función para iniciar un juego.
 * let pasesJugador = null; // Variable global para almacenar los pases del jugador
 * pasesJugador= 18;
 * let efectividad = 87%
 */
// esto está bien pulgar arriba
/**
 * EJERCICIO 2: DATOS DE UN JUGADOR
 * Objetivo: Entender cómo una variable puede cambiar de tipo (Tipado Dinámico).
 */

// 1. Inicializamos con null (No tiene pases aún)
let pasesJugador = null; 
console.log(pasesJugador);

// 2. El jugador hace sus primeros pases (Ahora es un número)
pasesJugador = 18;
console.log(pasesJugador);

// 3. Cambiamos a efectividad (Ahora es un string con el símbolo %)
pasesJugador = "87%";
console.log(pasesJugador);

// Pie de página solicitado
console.log("\nCopyright 2025");
console.log("holamundo.io");