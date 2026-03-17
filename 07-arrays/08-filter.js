const usuarios = [
    {edad: 17, nombre: 'Nicolas'},
    {edad: 13, nombre: 'Fernando'},
    {edad: 25, nombre: 'Anna'},
    {edad: 32, nombre: 'Yuko' },
    {edad: 21, nombre: 'Antonio'},
];
const mayores = usuarios.filter((usuarios) => usuarios.edad > 17)
const menores = usuarios.filter((usuarios) => usuarios.edad < 18)
// Array.map