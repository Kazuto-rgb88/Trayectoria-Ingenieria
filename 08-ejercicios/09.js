const usuarios = [
    { edad: 18, nombre: 'Nico', plan: 'premium' },
    { edad: 33, nombre: 'Chanchito', plan: 'free' },
    { edad: 25, nombre: 'Fernanda', plan: 'gold' },
    { edad: 13, nombre: 'Felipe', plan: 'free' },
];

const users = [
    { age: 22, name: 'Michael', membership: 'premium' },
    { age: 27, name: 'Kevin', membership: 'free' },
    { age: 29, name: 'Happy big', membership: 'free' },
];

// 1. Unificamos 'usuarios' al formato inglés
const usuariosNormalizados = usuarios.map(u => ({
    age: u.edad,
    name: u.nombre,
    membership: u.plan
}));

// 2. Fusionamos ambos arrays (ahora ambos hablan "inglés")
const combinados = usuariosNormalizados.concat(users);

// 3. Ordenamos por 'age' (la X era 'combinados')
combinados.sort((a, b) => a.age - b.age);

// 4. Creamos la lista HTML (usando comillas simples por si no tienes backticks)
const listaLi = combinados.map(u => {
    return '<li>Nombre: ' + u.name + ', Edad: ' + u.age + '</li>';
});

// 5. Plantilla final
const html = '<ul>\n' + listaLi.join('\n') + '\n</ul>';

console.log("Resultado de la fusión y ordenado:");
console.log(html);

// unificar las estructuras de usuarios y user
// fusionar los array
// ordenar por edad
// crear plantilla HTML
// <li></li> Nombre: name, edad: age, etc