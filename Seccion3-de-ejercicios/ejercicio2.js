// Vamos a ayudara a nuestros amigos a crear contraseñas seguras.
/**
 * EJERCICIO 2: VALIDACIÓN DE CONTRASEÑA
 * Organización Lógica y Estructural
 */

// 1. CONSTANTES GLOBALES (Variables que no cambian y presiden el programa)
// Es mejor tenerlas aquí para que, si el día de mañana el jefe de Kaspersky 
// te dice que el mínimo ya no es 12 sino 16, solo cambies una línea.
const LONGITUD_MINIMA = 12;

// 2. FUNCIÓN DE COMPORTAMIENTO
function validarPassword() {
    // Obtenemos los elementos del DOM (Document Object Model)
    const passwordUsuario = document.getElementById('passInput').value;
    const display = document.getElementById('mensaje');

    // Resetear el estado del mensaje (limpiar estilos anteriores)
    display.classList.remove('hidden', 'bg-green-900', 'bg-red-900', 'text-green-200', 'text-red-200');
    display.classList.add('block'); // Asegurarnos de que sea visible

    // 3. CONTROL DE FLUJO (La lógica pura)
    if (passwordUsuario.length < LONGITUD_MINIMA) {
        // Caso: Insegura
        console.log("Error: Longitud insuficiente.");
        display.innerText = "❌ Insegura: Tiene menos de " + LONGITUD_MINIMA + " caracteres.";
        display.classList.add('bg-red-900', 'text-red-200');
    } 
    else if (passwordUsuario.length === LONGITUD_MINIMA) {
        // Caso: Justo en el límite
        console.log("Aviso: Longitud mínima alcanzada.");
        display.innerText = "✅ Aceptable: Tiene exactamente " + LONGITUD_MINIMA + " caracteres.";
        display.classList.add('bg-green-900', 'text-green-200');
    }
    else {
        // Caso: Segura (Mayor a 12)
        console.log("Éxito: Contraseña robusta.");
        display.innerText = "🚀 Excelente: Supera los " + LONGITUD_MINIMA + " caracteres.";
        display.classList.add('bg-green-900', 'text-green-200');
    }
}