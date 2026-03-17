/**
 * EJERCICIO 3: FILTRADO DE USUARIOS
 * * CONCEPTOS CLAVE APLICADOS:
 * * 1. Abstracción: No le dijimos al código CÓMO iterar, 
 * sino QUÉ condición deben cumplir los datos.
 * * 2. Operador de Desigualdad Estricta (!==): 
 * Fundamental para descartar valores específicos.
 * * 3. Predicado: La función (u) => u.plan !== 'free' se llama predicado.
 * Es una función que devuelve true o false.
 */

const usuarios = [
    { edad: 18, nombre: 'Nico', plan: 'premium' },
    { edad: 33, nombre: 'Chanchito', plan: 'free' },
    { edad: 25, nombre: 'Fernanda', plan: 'gold' },
    { edad: 13, nombre: 'Felipe', plan: 'free' },
];

function getPaidUsers(usrs) {
    // La esencia del ejercicio:
    return usrs.filter(u => u.plan !== 'free');
}

const resultado = getPaidUsers(usuarios);

console.log("Usuarios con acceso pagado:", resultado);

// Verificación de Longitud:
console.log(`Original: ${usuarios.length} | Filtrados: ${resultado.length}`);