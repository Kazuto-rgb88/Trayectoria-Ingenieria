const usuarios = [
    { edad: 18, nombre: 'Nico', plan: 'premium' },
    { edad: 33, nombre: 'Chanchito', plan: 'free' },
    { edad: 25, nombre: 'Fernanda', plan: 'gold' },
    { edad: 13, nombre: 'Felipe', plan: 'free' },
];

function cuantosPremium(usrs) {
    // Al agregar .length al final, transformamos el array en un número
    return usrs.filter(u => u.plan === 'premium').length;
}

function cuantosMayores(usrs) {
    // Tu lógica de 'u.edad > 17' es perfecta, solo falta el .length
    return usrs.filter(u => u.edad > 17).length;
}

console.log("Número de usuarios Premium:");
console.log(cuantosPremium(usuarios)); // Ahora imprimirá: 1

console.log("Número de usuarios mayores de edad:");
console.log(cuantosMayores(usuarios)); // Ahora imprimirá: 3
/**
 * otra forma de resolverlo:
 * const usuarios = [
    { edad: 18, nombre: 'Nico', plan: 'premium' },
    { edad: 33, nombre: 'Chanchito', plan: 'free' },
    { edad: 25, nombre: 'Fernanda', plan: 'gold' },
    { edad: 13, nombre: 'Felipe', plan: 'free' },
];

/**
 * Usamos .reduce para contar directamente sin crear arrays temporales.
 * acc = acumulador (el conteo actual)
 * el = elemento (el usuario actual)
 */

/*function cuantosPremium(usrs) {
    return usrs.reduce((acc, el) => 
        el.plan !== 'free' ? acc + 1 : acc, 0
    );
}

function cuantosMayores(usrs) {
    return usrs.reduce((acc, el) => 
        el.edad >= 18 ? acc + 1 : acc, 0
    );
}

console.log("Conteo con Reduce (Optimizado):");
console.log("Premium/Gold:", cuantosPremium(usuarios));
console.log("Mayores:", cuantosMayores(usuarios));

/* EXPLICACIÓN TÉCNICA:
  - El '0' al final es el valor inicial del contador.
  - El operador ternario (?) decide si sumamos 1 o si mantenemos el valor anterior.
  - Esto es O(n) en complejidad temporal y O(1) en memoria adicional.
*/
 