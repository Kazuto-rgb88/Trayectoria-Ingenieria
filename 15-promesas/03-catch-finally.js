let promesa1 = new Promise((res, rej) => {
    resolve(12);
});

let promesa2 = new Promise((res, rej) => {
    res(15);
});

promesa1.then(valor => {
    console.log(valor)
}).then(() => {
    console.log('nace una nueva promesa')
})

// cadena de promesas
promesa1.then(valor => {
    if (valor > 10) {       // evalua con el if si el valor de la promesa es mayor a 10, para pasar a la siguiente promesa
        return promesa2;    // la magia de aquí es que con then se pueden hacer cadenas de promesas con el return
    }
}).then(valor2 => {
    return valor2;
})
.catch(e => console.log(e))
.finally(() => console.log('acá estamos en finally')) // nunca recibe argumentos, sirve como para el típico mensaje de "cargando"
// o como un mensaje que sirve para decir literalmente que "loading" mientras llega la info a un servidor mientras carga
// siempre se ejecuta sin importar lo que pase