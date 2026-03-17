/**
 * GETTERS Y SETTERS
 * Objetivo: Controlar el acceso y la modificación de las propiedades.
 * Concepto: Interceptar la lectura (get) y la escritura (set).
 */

class ContratoLaboral {
    constructor(puesto, sueldo) {
        this.puesto = puesto;
        // Usamos un nombre con "_" para indicar que es "privado" por convención
        // (aunque para privacidad real usaríamos #, pero Nico suele enseñar esto así primero)
        this._sueldo = sueldo; 
    }

    /**
     * GETTER (Lectura)
     * Se comporta como una propiedad, pero es una función.
     * Útil para dar formato a los datos al salir.
     */
    get sueldo() {
        return `S/. ${this._sueldo.toLocaleString()}`;
    }

    /**
     * SETTER (Escritura)
     * Se ejecuta cuando intentas asignar un valor: objeto.sueldo = 4000
     * Aquí es donde aplicas la LÓGICA DE SOBERANÍA (validación).
     */
    set sueldo(nuevoSueldo) {
        if (nuevoSueldo < 4000) {
            console.error("[SISTEMA]: Error. No se aceptan ofertas por debajo del mínimo de supervivencia (4,000).");
            return;
        }
        console.log(`[SISTEMA]: Sueldo actualizado a ${nuevoSueldo}.`);
        this._sueldo = nuevoSueldo;
    }
}

// --- EJECUCIÓN ---

const miOferta = new ContratoLaboral("Fullstack Developer", 3500);

// 1. Usando el GETTER (Nota que no usas paréntesis: miOferta.sueldo())
console.log(miOferta.sueldo); // Salida: S/. 3,500

// 2. Usando el SETTER (Intento de explotación del sistema)
miOferta.sueldo = 3800; // Salida: Error. No se aceptan ofertas por debajo...

// 3. Actualización válida
miOferta.sueldo = 4500; // Salida: Sueldo actualizado a 4500.
console.log(miOferta.sueldo); // Salida: S/. 4,500