/**
 * SISTEMA DE TOLERANCIA A FALLOS
 * Objetivo: Sumar elementos de un array con validación estricta.
 */

function sumaTodo(arr) {
    // 1. VALIDACIÓN DE ENTRADA (Arquitectura robusta)
    if (!Array.isArray(arr)) {
        // 'throw' detiene la ejecución y envía una "señal de error" al exterior
        throw new Error('Error Crítico: El parámetro no es un array');
    }

    return arr.reduce((acc, el) => {
        // 2. VALIDACIÓN DE DATOS (Integridad del cálculo)
        if (typeof el !== 'number' || Number.isNaN(el)) {
            throw new Error(`Error de Integridad: El elemento "${el}" no es un número`);
        }
        return acc + el;
    }, 0); // Agregamos el 0 inicial para mayor seguridad
}

/**
 * PROTOCOLO TRY/CATCH
 * 'try': Zona de pruebas. Si algo falla aquí, salta al catch.
 * 'catch': Protocolo de emergencia. Evita que el programa muera.
 */

try {
    // Caso de prueba fallido: Enviamos un objeto en lugar de un array
    console.log(sumaTodo({ prop: 1 }));
} catch (e) {
    // 'e' es el objeto del error que contiene el mensaje que escribimos arriba
    console.error("ALERTA DEL SISTEMA:", e.message);
}

// Gracias al try/catch, el código puede seguir ejecutándose aquí abajo
console.log("El sistema sigue operativo después del error.");