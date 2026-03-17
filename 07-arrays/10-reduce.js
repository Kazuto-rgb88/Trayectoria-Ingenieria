const numeros = [1, 2, 3, 4]
// const suma = numeros.reduce((acumulador, elemento) => {
    // }, valor inicial, ejmplo 0)
    const suma = numeros.reduce ((acc, el) => {
        return acc + el;
    })
    console.log(suma);
    // otra funcionalidad
    const anidado = [[1,2], 3, [4,5]]// de esta manera solo puede soportar 3 elementos.
    // queremos que sea así [1, 2, 3, 4, 5];
    const plano = anidado.reduce((acc, el) => acc.concat(el), []);
    console.log(plano)

    const usuarios = [
    {edad: 17, nombre: 'Nicolas'},
    {edad: 13, nombre: 'Fernando'},
    {edad: 25, nombre: 'Anna'},
    {edad: 32, nombre: 'Yuko' },
    {edad: 21, nombre: 'Antonio'},
];
const indexado = usuarios.reduce((acc, el) => ({
    ...acc,
    [el.nombre]: el,
}), {});

console.log(indexado);