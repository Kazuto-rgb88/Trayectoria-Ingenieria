/**
 * ASYNC / AWAIT
 * La forma más humana y legible de manejar la asincronía.
 * Imaginalo como un proceso de construcción: no puedes poner el techo
 * hasta que los cimientos estén listos.
 */

// 1. Una función que devuelve una promesa (El Contrato)
const obtenerDatosDelServidor = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 1) {
                resolve({ id: 1, nombre: "Joseph", rol: "Ingeniero" });
            } else {
                reject("Error: Usuario no encontrado en la base de datos.");
            }
        }, 2000); // Simulamos 2 segundos de latencia
    });
};

/**
 * LA FUNCIÓN ASÍNCRONA
 * 'async' le dice a JS que esta función contendrá esperas.
 * 'await' pausa la ejecución de ESTA función hasta que la promesa termine.
 */
async function ejecutarProceso() {
    console.log("--- Inicio de la operación de soberanía ---");

    try {
        // En lugar de usar .then(), guardamos el resultado directamente en una variable
        console.log("Solicitando datos del usuario 1...");
        const usuario = await obtenerDatosDelServidor(1); 
        
        // El código se detiene en la línea de arriba hasta que llegan los datos
        console.log("Datos recibidos:", usuario.nombre);

        console.log("Verificando permisos de acceso...");
        // Aquí podrías poner otro await si necesitas otra consulta
        
        console.log("Acceso concedido al sistema.");

    } catch (error) {
        // ¡Aquí usamos el try/catch de toda la vida! 
        // Ya no necesitamos .catch() al final de la cadena.
        console.error("Fallo crítico en el sistema:", error);
    } finally {
        console.log("--- Fin de la ejecución. Sistema en espera ---");
    }
}

// Ejecutamos la función
ejecutarProceso();

/**
 * ANALOGÍA PARA JOSEPH:
 * Programar con .then() es como dar instrucciones a un político: 
 * "Haz esto, LUEGO si pasa esto haz lo otro, LUEGO lo otro...".
 * * Programar con Async/Await es como ser el dueño del sistema:
 * "Espera a que lleguen los datos. ¿Llegaron? Bien, ahora imprime el nombre".
 */