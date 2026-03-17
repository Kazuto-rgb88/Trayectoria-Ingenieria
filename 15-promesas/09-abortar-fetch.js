/**
 * ABORT CONTROLLER: El interruptor de emergencia.
 * Útil para evitar fugas de memoria o para cancelar peticiones
 * que tardan más de lo permitido (Timeout).
 */

// 1. Creamos el controlador (El control remoto)
const controller = new AbortController();
const signal = controller.signal; // Esta es la señal que vincularemos al fetch

const url = 'https://jsonplaceholder.typicode.com/todos/1';

// 2. Lanzamos el fetch pasando la señal en las opciones
fetch(url, { signal })
    .then(response => response.json())
    .then(data => {
        console.log("Datos recibidos:", data);
    })
    .catch(err => {
        // Si la petición fue abortada, el error tendrá el nombre 'AbortError'
        if (err.name === 'AbortError') {
            console.log("✅ Petición cancelada con éxito por el usuario/sistema.");
        } else {
            console.error("❌ Ocurrió un error real de red:", err);
        }
    });

/**
 * 3. EL ACTO DE ABORTAR
 * Aquí simulamos que, por alguna razón (un botón de cancelar o un temporizador),
 * decidimos abortar la misión.
 */
console.log("Esperando respuesta... (o no)");

// Abortamos la petición inmediatamente (o después de un tiempo)
// En este ejemplo, la abortamos después de 10 milisegundos para forzar el cierre
setTimeout(() => {
    controller.abort(); 
}, 10);

/**
 * CASO DE USO REAL: TIMEOUT
 * Si la API no responde en 5 segundos, abortamos automáticamente.
 */
async function fetchConTimeout(tiempoLimite) {
    const selector = new AbortController();
    const id = setTimeout(() => selector.abort(), tiempoLimite);

    try {
        const respuesta = await fetch(url, { signal: selector.signal });
        clearTimeout(id); // Si llega a tiempo, cancelamos el temporizador de aborto
        const datos = await respuesta.json();
        console.log("Logramos obtener los datos a tiempo:", datos.title);
    } catch (e) {
        if (e.name === 'AbortError') {
            console.log("El servidor tardó demasiado. Operación cancelada por seguridad.");
        }
    }
}

// Intentar obtener datos con un límite de 2 segundos
fetchConTimeout(2000);