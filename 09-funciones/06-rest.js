/*function suma (a, b, ...rest) {
    console.log(rest);
}
suma (1, 2, 3, 4) */
const suma = (a, b, ...rest) => {
    console.log(rest);
}
// suma(1, 2, 3, 4, 5, 6)
const logMsg = (desc, ...mesgs) => {
    for (let msg of msgs) {
        console.log(desc, msg);
    }
}
losMsg('Servidor:', 'Error 1', 'Petición aceptada', 'socket activo');
let mensajes = ['Servidor:', 'Error 1', 'Petición aceptada', 'socket activo']
losMsg('Cliente móvil', ...mensajes);

/**
 * LECCIÓN: EL OPERADOR DE TRES PUNTOS (...)
 * 1. REST (Empaquetar): Se usa en los parámetros de la función.
 * 2. SPREAD (Desempaquetar): Se usa para copiar o expandir datos.
 */

// --- 1. USO COMO 'REST' (Recoger datos) ---
// Aquí decimos: "Coge el primer número y el resto mételo en una bolsa llamada 'otros'"
const procesarNumeros = (primero, ...otros) => {
    console.log("El líder es:", primero);
    console.log("Los subordinados (Array real) son:", otros);
};

procesarNumeros(1, 2, 3, 4, 5);


// --- 2. USO COMO 'SPREAD' (Esparcir datos) ---
// Imagina que tienes una lista de precios y quieres añadir uno nuevo sin mutar el original.
const preciosBase = [100, 200, 300];

// "Crea un nuevo array, esparce los preciosBase y añade 400"
const todosLosPrecios = [...preciosBase, 400]; 

console.log("Precios antiguos:", preciosBase);
console.log("Precios nuevos:", todosLosPrecios);


// --- 3. UN EJEMPLO COMBINADO ---
// Una función que suma todos los números que le pases, no importa cuántos sean.
const sumarInfinita = (...numeros) => {
    // .reduce es un método de Array que suma todo el contenido
    return numeros.reduce((acc, n) => acc + n, 0);
};

const miLista = [5, 5, 10];

// Usamos SPREAD para pasar los elementos de la lista uno a uno
console.log("Resultado suma:", sumarInfinita(...miLista));