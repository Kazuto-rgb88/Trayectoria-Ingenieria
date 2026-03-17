/**
 * REGLAS DE ORO DE 'THIS'
 * 1. En un objeto: Apunta al objeto mismo.
 * 2. En una función normal (fuera de objeto): Apunta a 'window' (el sistema global).
 * 3. Con 'new': Apunta al nuevo objeto que se está construyendo.
 * 4. En Arrow Functions: No tiene 'this' propio, usa el del padre.
 */

// --- 1. CONTEXTO DE OBJETO ---
const user = {
    name: 'Nicolas',
    login() {
        // 'this' es el dueño de la función: el objeto 'user'
        console.log("Login de:", this.name); 
    },
};

user.login(); // Imprime 'Nicolas' porque 'user' llamó a la función.

// --- 2. CONTEXTO DE CONSTRUCTOR (Arquitectura de Objetos) ---
function Log(mensaje) {
    // Al usar 'new', JS crea un objeto vacío y dice: "this ahora es ese objeto"
    this.mensaje = mensaje;
    this.imprimir = function() {
        console.log("Mensaje del sistema:", this.mensaje);
    };
}

const logger = new Log('Soberanía Digital'); 
logger.imprimir();

// --- 3. EL PROBLEMA DE LOS CALLBACKS Y LA SOLUCIÓN ARROW ---
const usuario = {
    nombre: 'Nicolas',
    ciudadanias: ['Chile', 'Colombia', 'Rusia'],
    mostrarCiudadanias() {
        // Aquí 'this' es 'usuario'
        this.ciudadanias.forEach(ciudadania => {
            // Gracias a la Arrow Function (=>), 'this' sigue siendo 'usuario'.
            // Si aquí usáramos 'function' normal, 'this' se perdería y apuntaría a window.
            console.log(`${this.nombre} tiene ciudadanía de: ${ciudadania}`);
        });
    }
}

usuario.mostrarCiudadanias();

/**
 * RESUMEN PARA TU MENTE ANALÍTICA:
 * Imagina que 'this' es una etiqueta que dice "PROPIETARIO ACTUAL".
 * - Si entras a una casa (objeto), el propietario es el dueño de la casa.
 * - Si estás en la calle (global), el propietario es el Estado (window).
 * - Si construyes una casa nueva (new), el propietario eres tú mientras la haces.
 */