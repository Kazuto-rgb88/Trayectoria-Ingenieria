/**
 * CONFIGURACIÓN DE PETICIONES HTTP (Fetch Options)
 * Aquí es donde definimos la "intención" de nuestra comunicación con el servidor.
 */

const url = 'https://jsonplaceholder.typicode.com/todos';

// Definimos el objeto de configuración (Las reglas del juego)
const opciones = {
    /**
     * 1. METHOD: El verbo de acción.
     * GET: Leer (default)
     * POST: Crear algo nuevo
     * PUT/PATCH: Actualizar algo existente
     * DELETE: Borrar algo
     */
    method: 'POST', 

    /**
     * 2. BODY: La carga útil (Payload).
     * Como el servidor no entiende objetos de JS directamente, 
     * usamos JSON.stringify para convertirlo en una cadena de texto plana.
     */
    body: JSON.stringify({
        title: 'Lección de Soberanía',
        userId: 1,
        completed: false
    }),

    /**
     * 3. HEADERS: Los metadatos de la comunicación.
     * Aquí le decimos al servidor qué tipo de datos enviamos 
     * y, si fuera necesario, nuestras credenciales de seguridad.
     */
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
        'Authorization': 'Bearer token_de_seguridad_123', // Ejemplo de llave
    },

    /**
     * 4. CACHE: Gestión de la memoria temporal.
     * 'default' : el valor por defecto para pedir datos al servidor
     * 'no-cache': Fuerza al navegador a pedir datos frescos siempre.
     * 'force-cache': Usa lo que ya tiene guardado aunque sea viejo.
     * 'only-if-cache' : solo envía una respuesta siempre y cuando ya haya calculado la respuesta guardada en el cache
     */
    cache: 'no-cache', 
};

// Ejecución del comando
fetch(url, opciones)
    .then(response => {
        // Verificamos si el servidor aceptó la petición (201 para creado)
        if (response.ok) {
            console.log("Estado de la respuesta:", response.status);
            return response.json(); 
        }
        return Promise.reject(`Error del servidor: ${response.status}`);
    })
    .then(data => {
        console.log("Servidor confirma recepción de datos:", data);
    })
    .catch(error => {
        console.error("Fallo en la transmisión:", error);
    });

/**
 * REFLEXIÓN PARA JOSEPH:
 * El 'body' es tu mensaje, los 'headers' son tu identificación 
 * y el 'method' es tu orden. Estás operando la máquina.
 */