// automatizar un alimentador para perros y gatos, para ello debemos determinar la camtidad de comida dependiendo del peludo o del michi
/**
 * EJERCICIO 7: SISTEMA DE ALIMENTACIÓN AUTOMÁTICA
 * Objetivo: Calcular la ración exacta según especie y peso.
 */

// 1. Entradas
const tipoMascota = "perro"; // "perro" o "gato"
const peso = 12;            // Peso en kg
let cantidadComida;         // Cantidad en gramos

console.log("--- Iniciando Alimentador Pro-Pet ---");

// 2. Lógica Anidada (Estructura de Árbol)
if (tipoMascota === "perro") {
    
    // Rangos para Perros
    if (peso < 5) {
        cantidadComida = 100;
    } else if (peso >= 5 && peso < 10) {
        cantidadComida = 200;
    } else if (peso >= 10 && peso < 20) {
        cantidadComida = 300;
    } else {
        cantidadComida = 400;
    }

} else if (tipoMascota === "gato") {
    
    // Rangos para Gatos
    if (peso < 3) {
        cantidadComida = 50;
    } else if (peso >= 3 && peso < 6) {
        cantidadComida = 100;
    } else {
        cantidadComida = 150;
    }

} else {
    console.log("Error: Tipo de mascota no reconocido.");
}

// 3. Salida Final
if (cantidadComida) {
    console.log("Mascota detectada: " + tipoMascota);
    console.log("Peso: " + peso + " kg");
    console.log("Dispensando: " + cantidadComida + "g de alimento.");
}

console.log("--- Sistema en Espera ---");