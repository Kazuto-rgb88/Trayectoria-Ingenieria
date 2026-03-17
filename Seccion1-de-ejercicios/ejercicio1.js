/**
 * EJERCICIO 1: DATOS DE IDENTIFICACIÓN
 * En este archivo aplicamos variables, constantes, tipos de datos y funciones.
 */

// 1. Definición de variables y constantes
const nombre = "Pancho";         // Constante: el nombre no cambia
const apellido = "Chaparro";     // Constante
const fechaNacimiento = "1990";  // Constante
const paisNacimiento = "Perú";   // (Agregué el que faltaba)
let edad = 35;                   // Let: la edad cambia cada año
let direccion = "Calle Random 123";
const tieneSuscripcion = true;   // Boolean

// 2. La función (La máquina que imprime)
// He añadido el parámetro 'pais' para que esté completo
function mostrarCarta(nombre, apellido, fecha, edad, direccion, pais) {
    console.log("--- Carta de Identificación ---");
    console.log("Nombre: " + nombre);
    console.log("Apellido: " + apellido);
    console.log("Fecha de Nacimiento: " + fecha);
    console.log("País de nacimiento: " + pais);
    console.log("Edad: " + edad);
    console.log("Dirección: " + direccion);
    
    // Un toque extra: informar sobre la suscripción
    if (tieneSuscripcion) {
        console.log("Estado: Suscripción Activa en Hola Mundo");
    }

    console.log("\nCopyright 2025");
    console.log("holamundo.io");
}

// 3. EJECUCIÓN (El botón de encendido)
// Aquí pasamos las variables como ARGUMENTOS
mostrarCarta(nombre, apellido, fechaNacimiento, edad, direccion, paisNacimiento);