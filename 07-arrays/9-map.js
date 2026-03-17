const usuarios = [
    {edad: 17, nombre: 'Nicolas'},
    {edad: 13, nombre: 'Fernando'},
    {edad: 25, nombre: 'Anna'},
    {edad: 32, nombre: 'Yuko' },
    {edad: 21, nombre: 'Antonio'},
];

// const lista = usuarios.map((/elemento, indice, arr))
// const lista = usuarios.map(u => ´<list>${u.nombre}</list>´)
// const html = ´<ol>${lista.join(´´)}</ol>
    const mapped = usuarios.map(u => {
        return {
            ...u,
            mayor: u.edad > 17,
        }
    });
    console.log(mapped);