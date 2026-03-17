// tenemos una batería portatil que puede cargar dispositivos electrónicos en simultaneo. Gracias a los algoritmos de gestión de energía, la batería puede distribuir la carga de manera eficiente entre los dispositivos conectados.
// vamos a crear una función que simule la carga de varios dispositivos conectados a la batería portatil. La función debe recibir un array con los nombres de los dispositivos y el nivel de batería inicial de cada uno (en porcentaje). 
// La función debe devolver un objeto con el nivel de batería final de cada dispositivo después de una hora de carga, considerando que la batería portatil tiene una capacidad limitada y distribuye la carga equitativamente entre los dispositivos conectados.
/**
 * EJERCICIO 4: ALGORITMO DE DISTRIBUCIÓN DE POTENCIA
 * Objetivo: Asignar los Watts (W) correctos según el tipo de dispositivo.
 */

// 1. Entradas
const dispositivo = "macbook"; // Prueba con: "telefono", "macbook", "lampara" o "radio"
let potencia; // La dejamos sin valor inicial como pide el PDF

console.log("--- Analizando dispositivo conectado ---");

// 2. Evaluación con Switch (Control de Flujo)
// Usamos switch porque tenemos opciones fijas y conocidas.
switch (dispositivo) {
    case "telefono":
        potencia = 25;
        break;
        
    case "macbook":
        potencia = 65;
        break;
        
    case "lampara":
        potencia = 5;
        break;
        
    default:
        // Si conectamos "algún otro dispositivo"
        potencia = 0;
        break;
}

// 3. Salida de Datos
if (potencia > 0) {
    console.log("El dispositivo '" + dispositivo + "' está recibiendo: " + potencia + " Watts.");
} else {
    console.log("Dispositivo no reconocido. Potencia suministrada: 0 Watts.");
}

/**
 * ACLARACIÓN TÉCNICA:
 * El 'break' es fundamental. Si no lo pones, el código sigue bajando 
 * y le daría la potencia de la lámpara a tu teléfono. Es como un freno.
 */