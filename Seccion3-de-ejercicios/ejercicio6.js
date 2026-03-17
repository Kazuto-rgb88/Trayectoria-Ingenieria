// tenemos un Banco que presta dinero a muchos clientes, algunos de ellos no tienen una cuenta con nosotros
// el banco quiere cobrar un interés diferente dependiendo del puntaje del cliente.
// Considerando que a nuestros clientes les podremos ofrecer un descuento del 10% en su préstamo, siempre y cuando la tasa no sea menor a 15 %
/**
 * EJERCICIO 6: EVALUACIÓN DE PRÉSTAMOS
 * Objetivo: Determinar la tasa de interés según historial crediticio y fidelidad.
 */

// 1. Entradas
const tieneCuenta = true;      // ¿Es cliente del banco?
const puntajeCredito = 720;     // Score del solicitante
let tasaInteres;                // Iniciará sin valor como pide el PDF

console.log("--- Departamento de Riesgos Bancarios ---");

// 2. Determinación de la Tasa Base (Según puntajes del PDF)
if (puntajeCredito >= 750) {
    tasaInteres = 10;
} else if (puntajeCredito >= 700 && puntajeCredito <= 749) {
    tasaInteres = 15;
} else if (puntajeCredito >= 650 && puntajeCredito <= 699) {
    tasaInteres = 10; // Nota: El PDF repite 10% aquí, lo respetamos.
} else {
    tasaInteres = null; // Menor a 650 no hay crédito
}

// 3. Evaluación de Aprobación y Descuento
if (tasaInteres === null) {
    console.log("Lo sentimos, no podemos ofrecerle un crédito con su puntaje actual.");
} else {
    console.log("¡Crédito aprobado!");
    
    // Aplicamos descuento del 10% solo si tiene cuenta Y la tasa NO es menor a 15%
    // "No sea menor a 15%" significa que es 15% o más.
    if (tieneCuenta && tasaInteres >= 15) {
        console.log("Aplicando descuento del 10% por ser cliente...");
        tasaInteres = tasaInteres - 10;
    }

    console.log("Su tasa de interés final es de: " + tasaInteres + "%");
}

console.log("--- Fin del proceso de evaluación ---");