// vamos a definir si una tetera tiene agua, si la tiene va a hervir el agua, si no tiene agua, no se enciende la tetera.
// vamos a crear tres variables: tieneAgua, estaEncendida, temperaturaAgua
/**
 * EJERCICIO 3: SISTEMA DE CONTROL DE PAVA ELÉCTRICA
 * Objetivo: Simular el proceso de calentamiento basado en sensores (agua y temperatura).
 */

// 1. Entradas (Variables de estado inicial)
let tieneAgua = true;       // Boolean: Indica presencia de líquido
let estaEncendida = false;  // Boolean: Estado del interruptor
let temperatura = 0;        // Number: Sensor de calor

console.log("--- Iniciando Sistema de Control ---");

// 2. Evaluación de Seguridad (¿Hay agua?)
if (tieneAgua) {
    // Si hay agua, procedemos a encender
    estaEncendida = true;
    console.log("La pava está encendida");

    // 3. Ciclo de Calentamiento (Loop)
    // El agua sube de 25 en 25 hasta llegar a 100
    while (estaEncendida && temperatura < 100) {
        console.log("Calentando agua... la temperatura es de: " + temperatura + " grados");
        
        // Sumamos 25 grados en cada iteración según el PDF
        temperatura += 25;

        // Verificamos si llegamos al máximo para apagar el sistema
        if (temperatura >= 100) {
            estaEncendida = false; // Apagado automático de seguridad
            console.log("La temperatura de la pava ha llegado al máximo, la pava se apagará.");
        }
    }

    // 4. Salida Final
    console.log("Ahora tienes agua caliente a " + temperatura + " grados");

} else {
    // Si no hay agua, el sistema bloquea el encendido
    console.log("La pava no tiene agua, no puede encender");
}

console.log("--- Sistema en Standby ---");