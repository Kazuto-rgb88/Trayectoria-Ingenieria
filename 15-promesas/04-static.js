/**
 * PROTOCOLO DE CONTINGENCIA: CATCH Y FINALLY
 * En la ingeniería de software, el error no es un fracaso, 
 * es una posibilidad estadística que debe ser gestionada.
 */

const promesaConRiesgo = (probabilidadExito) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (probabilidadExito > 0.5) {
                resolve("✅ Operación exitosa: Datos procesados.");
            } else {
                reject("❌ Error crítico: Fallo en la integridad del dato.");
            }
        }, 2000);
    });
};

/**
 * 1. MÉTODO TRADICIONAL (.then / .catch / .finally)
 */
promesaConRiesgo(0.2) // Forzamos el fallo
    .then(valor => {
        console.log(valor);
    })
    .catch(error => {
        // CATCH: "Atrapa" el rechazo. Si no está, el error sube al sistema
        // y puede detener toda la ejecución (crash).
        console.error("Protocolo Catch activado:", error);
    })
    .finally(() => {
        // FINALLY: Se ejecuta SIEMPRE. 
        // No le importa si hubo éxito o error. Es para limpieza.
        console.log("Finally: Cerrando conexión y liberando memoria.");
    });

/**
 * 2. MÉTODO MODERNO (Async/Await con Try/Catch/Finally)
 * Aquí es donde el código se vuelve realmente limpio.
 */
async function ejecutarSistema() {
    console.log("--- Iniciando ciclo de prueba ---");
    
    try {
        const resultado = await promesaConRiesgo(0.8);
        console.log(resultado);
    } catch (err) {
        // El 'catch' aquí hace lo mismo que el .catch() de arriba
        console.error("Excepción capturada en el flujo async:", err);
    } finally {
        // Aquí apagas las luces, cierras la base de datos o detienes el 'loading'
        console.log("Protocolo de cierre finalizado.");
    }
}

ejecutarSistema();