const usuarios = [
    { id: 1, name: 'Chanchito' },
    { id: 1, name: 'Feliz' },
];
// para buscar elementos teníamos que hacer esto
// const resultado = usuarios.indexOf({ id: 1, name: 'Chanchito'})
// const resultado = usuarios.find(function(usuario) {
    //return usuario.id === 1;});
// una mejor manera de hacer esto es con una arrow function.
const resultado = usuarios.find(usuario => usuario.name === 'Chanchito');
console.log(resultado);
