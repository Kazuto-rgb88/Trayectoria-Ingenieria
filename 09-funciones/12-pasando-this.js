/**
 * LECCIÓN: CAMBIANDO EL CONTEXTO (Call, Apply, Bind)
 * Imagina que tienes una herramienta (función) que no es de nadie, 
 * pero quieres que trabaje para un dueño específico.
 */

const usuario1 = { nombre: 'Nicolas' };
const usuario2 = { nombre: 'Dimitri' };

function saludar(idioma, puntuacion) {
    // Aquí 'this' está volando, no tiene dueño.
    console.log(`${puntuacion} Hola ${this.nombre}, hablas ${idioma}`);
}

// 1. CALL: Ejecuta la función diciéndole "Tu dueño ahora es usuario1"
// Los argumentos se pasan uno por uno.
saludar.call(usuario1, 'Ruso', '!!!');

// 2. APPLY: Igual que call, pero los argumentos van en un Array (una maleta).
// Muy útil cuando tienes una lista de datos (Rest operator).
saludar.apply(usuario2, ['Español', '...']);

// 3. BIND: No ejecuta la función, sino que CREA una nueva función 
// que siempre tendrá a ese dueño amarrado para siempre.
const saludoFijo = saludar.bind(usuario1, 'Ruso', '!');
saludoFijo();