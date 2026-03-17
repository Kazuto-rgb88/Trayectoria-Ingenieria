let promesa = new Promise((resolve, reject) => {
    resolve('promesa a ejecutar')
})

/**
 * para hacer una promesa pendiente por un lapso de tiempo
 * let promesa = new Promise((resolve, reject) => {
        setTimeout(() => resolve('promesa a ejecutar'), 10000) son 10 segundos
    })
 */
/**
 * para rechazar una promesa
 * let promesa = new Promise((resolve, reject) => {
        setTimeout(() => reject('promesa a ejecutar'), 10000) son 10 segundos
    })
 */

promesa.then(
    valor => console.log(valor),
    e => console.log('error', e),
)