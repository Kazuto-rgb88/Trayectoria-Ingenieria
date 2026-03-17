// límite de tamaño para imágenes en bytes
/**
 * EJERCICIO 1: TAMAÑO MÁXIMO DE CARGA
 * Objetivo: Determinar si un archivo excede los 5 MB permitidos.
 */

// 1. Entradas
// El ejercicio pide 5 MB. 
// 1 MB = 1024 * 1024 bytes = 1,048,576 bytes.
// 5 MB = 5,242,880 bytes.
const LIMITE_TAMANIO_MB = 5242880; 

// Tamaño del archivo de ejemplo (puedes cambiarlo para probar)
const tamanyoArchivoInput = 6000000; // Ejemplo: un archivo de ~5.7 MB

// 2. Lógica de Control de Flujo
// Nico pide evaluar si es menor o igual (cumple) o mayor (excede).

if (tamanyoArchivoInput <= LIMITE_TAMANIO_MB) {
    // Si pesa 5 MB o menos
    console.log("El archivo cumple con el tamaño permitido.");
} else {
    // Si pesa más de 5 MB
    console.log("El archivo ha excedido el tamaño máximo permitido.");
}

/**
 * NOTA TÉCNICA:
 * Usamos solo 'if' y 'else' porque es una decisión binaria:
 * O cumple, o no cumple. No hay punto medio.
 */