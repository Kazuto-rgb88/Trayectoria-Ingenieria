function ordenar(texto, fn) {
    let resultado = texto.toLowerCase()
        .split('')
        .filter(letra => letra !== '')
        .sort()
        .join('');

    fn(resultado);
}
ordenar('hola mundo', console,log)
// otro ejercicio.
/**
 * SISTEMA DE GESTIÓN DE PROYECTOS
 * Objetivo: Crear una función que organice un proyecto con sus tareas.
 */

// 1. Usamos una Arrow Function
// 2. 'nombreProyecto' tiene un valor por defecto
// 3. 'tareas' usa el operador REST para empaquetar todo lo que venga después
const organizarProyecto = (nombreProyecto = "Estudios Generales", ...tareas) => {
    
    // Si no hay tareas, le damos un mensaje por defecto
    const listaFinal = tareas.length > 0 
        ? tareas 
        : ["No hay tareas pendientes"];

    return {
        proyecto: nombreProyecto,
        totalTareas: tareas.length,
        detalle: listaFinal,
        fecha: new Date().toLocaleDateString()
    };
};

// --- PRUEBAS DE CONTROL ---

// Caso A: Sin pasar ningún dato
console.log("Caso A:", organizarProyecto());

// Caso B: Pasando nombre y varias tareas (Rest en acción)
console.log("Caso B:", organizarProyecto(
    "Curso de Ruso", 
    "Estudiar el caso Genitivo", 
    "Practicar declinaciones", 
    "Ver película en ruso"
));

// Caso C: Solo tareas (pero hay que pasarle algo al primer parámetro o poner null)
console.log("Caso C:", organizarProyecto(undefined, "Comprar cuadernos", "Revisar sílabo"));