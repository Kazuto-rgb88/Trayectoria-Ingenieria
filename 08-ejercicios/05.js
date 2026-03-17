const usuarios = [
    { edad: 18, nombre: 'Nico', plan: 'premium' },
    { edad: 33, nombre: 'Chanchito', plan: 'free' },
    { edad: 25, nombre: 'Fernanda', plan: 'gold' },
    { edad: 13, nombre: 'Felipe', plan: 'free' },
];

function obtenerMayor(arr) {
    // Si el actual es más viejo que el acumulado, se vuelve el nuevo acumulado
    return arr.reduce((acc, el) => (el.edad > acc.edad ? el : acc));
}

function obtenerMenor(arr) {
    return arr.reduce((acc, el) => (el.edad < acc.edad ? el : acc));
    
}

const mayor = obtenerMayor(usuarios);
const menor = obtenerMenor(usuarios);

console.log("El mayor es:", mayor.nombre, "con", mayor.edad, "años.");
console.log("El menor es:", menor.nombre, "con", menor.edad, "años.");