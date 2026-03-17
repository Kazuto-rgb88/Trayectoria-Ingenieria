/**
 * FETCH: El protocolo de comunicación asíncrona.
 * Es un sistema de dos pasos: 
 * 1. Conexión (¿Hay respuesta?) 
 * 2. Extracción (¿Qué formato tiene la respuesta?)
 */

const url = 'https://jsonplaceholder.typicode.com/todos/1';

fetch(url)
    .then(response => {
        /**
         * PASO 1: EL ENVOLTORIO (Response)
         * El primer .then no recibe los datos, recibe un objeto de respuesta.
         * Es como recibir un paquete: primero ves si la caja está entera (response.ok).
         */
        
        if (response.ok) {
            // response.json() -> Si esperas un objeto de JS (lo más común)
            // response.text() -> Si quieres el contenido como una cadena de texto plana
            return response.json(); 
        }

        // Si el servidor responde pero con un error (ej. 404 o 500)
        return Promise.reject(`Error de sistema: ${response.status}`);
    })
    .then(data => {
        /**
         * PASO 2: EL CONTENIDO (Data)
         * Aquí es donde ya tienes la información desempaquetada y lista para usar.
         */
        console.log("Datos recibidos del servidor:", data);
        // Aquí podrías usar el DOM para mostrar 'data.title' en pantalla
    })
    .catch(error => {
        /**
         * EL PROTOCOLO DE FALLO
         * Se dispara si la URL está mal, si no hay internet o si hicimos el reject manual.
         */
        console.error("Fuga de datos o error de red:", error);
    });

/**
 * VERSIÓN ASYNC / AWAIT (Mucho más limpia para tu análisis)
 */
async function obtenerTarea() {
    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error("Fallo en la conexión");
        
        const datos = await respuesta.json();
        console.log("Tarea desde Async:", datos.title);
    } catch (err) {
        console.log("Error capturado:", err.message);
    }
}

obtenerTarea();