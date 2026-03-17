// tenemos un molino que muele cafe en grano y queremos simular su funcionamiento.
// el molino solo puede moler si tiene granos de cafe y si esta encendido.
// vamos a crear tres variables: tieneGranos, número de granos que necesitamos, tiempo de molienda en segundos.
/**
 * EJERCICIO 5: CONTROL DEL MOLINO DE CAFÉ
 * Objetivo: Calcular el tiempo de funcionamiento basado en la cantidad de tazas.
 */

// 1. Entradas (Variables solicitadas por el PDF)
const tieneContenedor = true; // ¿Está puesto el recipiente?
const numeroDeTazas = 3;     // Selección del usuario
const TIEMPO_POR_TAZA = 5;    // Segundos que tarda el molino por cada taza

console.log("--- Iniciando Molino de Café ---");

// 2. Evaluaciones de Seguridad y Lógica
if (!tieneContenedor) {
    // Si el contenedor no está puesto (es false)
    console.log("Error: No se puede encender, falta el contenedor de café molido.");
} 
else if (numeroDeTazas <= 0) {
    // Si el usuario no eligió tazas o puso un número negativo
    console.log("Error: No se ha seleccionado un número de tazas válido para realizar el proceso.");
} 
else {
    // 3. Proceso de Molienda (Si todo está OK)
    console.log("Iniciando el proceso de molienda...");
    
    // Calculamos el tiempo total: (Tazas * Tiempo por cada una)
    let tiempoTotal = numeroDeTazas * TIEMPO_POR_TAZA;
    
    console.log("Preparando " + numeroDeTazas + " tazas de café.");
    console.log("El proceso tomará " + tiempoTotal + " segundos.");
}

console.log("--- Fin del Programa ---");