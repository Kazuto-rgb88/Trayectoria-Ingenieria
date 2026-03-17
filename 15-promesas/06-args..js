let promesa1 = param1 => new Promise((res, rej) => {
    // calcula algo...
    const b = 'Hola Mundo';
    res(b);
});

let promesa2 = param2 => new Promise((res, rej) => {
    // calculamos algo...
    res(param2 + ',Hola Mundo');
});

Promise.resolve('Primer valor')
    .then(a => promesa1(a))
    .then(b => promesa2(b));

let promesa3 = (param1, param2) => new Promise((res, rej) => {
    res('Chanchito feliz');
});

async function main() {
    try {
        const a = await Promise.resolve('primer valor');
        const b = await promesa1(a);
        const _ = await promesa2(b);
    } catch (error) {
        console.log('error');
    }
}

/**
 * PASO DE PARÁMETROS EN PROMESAS
 * Las promesas por sí solas no reciben argumentos. 
 * Usamos funciones que "fabrican" promesas para pasarles datos.
 */

// 1. Definimos funciones que retornan promesas
// 'param1' es el argumento que entra al sistema
const fabricarPromesa1 = (param1) => {
    return new Promise((resolve, reject) => {
        const resultado = `Procesando: ${param1}`;
        resolve(resultado);
    });
};

const fabricarPromesa2 = (param2) => {
    return new Promise((resolve, reject) => {
        // Aquí tomamos lo que vino de la anterior y le añadimos algo
        const resultadoFinal = `${param2} -> Paso 2 Completado`;
        resolve(resultadoFinal);
    });
};

/**
 * MODO 1: CADENA (CHESS/PIPELINE)
 * El valor de una se inyecta en la siguiente automáticamente
 */
fabricarPromesa1("Inicio")
    .then(valor1 => fabricarPromesa2(valor1)) // 'valor1' entra como argumento
    .then(resultado => {
        console.log("Resultado Cadena:", resultado);
    });

/**
 * MODO 2: ASYNC / AWAIT (EL FAVORITO)
 * Aquí la asignación es mucho más clara y analítica.
 */
async function sistemaPrincipal() {
    try {
        console.log("--- Ejecutando Sistema Principal ---");
        
        // Asignamos el resultado a una constante 'a'
        const a = await fabricarPromesa1("Datos de entrada");
        
        // Usamos 'a' como parámetro para la siguiente función
        const b = await fabricarPromesa2(a);
        
        console.log("Flujo finalizado con éxito:", b);
        
    } catch (error) {
        console.error("Fallo en la línea de producción:", error);
    }
}

// Ejecución
sistemaPrincipal();

/**
 * EXPLICACIÓN PARA JOSEPH:
 * No es que la Promesa tenga parámetros, es que la FUNCIÓN que la crea los tiene.
 * Es como una caja (la función) que recibe materia prima (parámetros) 
 * y te entrega un producto (la promesa resuelta).
 */