/**
 * LECCIÓN: MÉTODOS ESTÁTICOS
 * Objetivo: Entender funciones que pertenecen a la Clase y no a la Instancia.
 * Contexto: Herramientas de utilidad pura.
 */

class AnalizadorDeSistema {
    constructor(nombre) {
        this.nombre = nombre;
    }

    // Método de Instancia (requiere un objeto creado)
    saludar() {
        return `Iniciando sesión para: ${this.nombre}`;
    }

    /**
     * MÉTODO ESTÁTICO (Static)
     * No usa 'this'. No necesita que crees un objeto con 'new'.
     * Es como una función de utilidad global encapsulada.
     */
    static calcularTiempoRestante(añoObjetivo) {
        const añoActual = new Date().getFullYear();
        const delta = añoObjetivo - añoActual;
        return delta > 0 ? `Faltan ${delta} años para el reinicio.` : "El tiempo se ha cumplido.";
    }

    static detectarToxicidad(frase) {
        const triggers = ["no seas malito", "ponte la camiseta", "una horita más"];
        const detectado = triggers.some(t => frase.toLowerCase().includes(t));
        return detectado ? "ALERTA: Manipulación emocional detectada." : "Comunicación profesional.";
    }
}

// --- EJECUCIÓN ---

// 1. Intentar llamar a un método estático desde una instancia da ERROR.
const miSesion = new AnalizadorDeSistema("Joseph");
// console.log(miSesion.calcularTiempoRestante(2060)); // Error: miSesion.calcularTiempoRestante is not a function

// 2. La forma correcta: Llamar directamente a la Clase.
console.log("--- RESULTADOS ANALÍTICOS ---");

const cuentaRegresiva = AnalizadorDeSistema.calcularTiempoRestante(2060);
console.log(cuentaRegresiva);

const checkLaboral = AnalizadorDeSistema.detectarToxicidad("Oye Joseph, no seas malito y saca el deploy hoy");
console.log(checkLaboral);

/**
 * ¿POR QUÉ USARLOS?
 * 1. Organización: Agrupas funciones relacionadas en un solo lugar.
 * 2. Memoria: No se replican en cada objeto que creas.
 * 3. Independencia: Son perfectos para cálculos matemáticos o validaciones.
 */