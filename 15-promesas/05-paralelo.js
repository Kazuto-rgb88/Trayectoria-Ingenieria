const p1 = Promise.resolve(3);
const p2 = 42;
const p3 = new Promise((resolve, reject) => {
    setTimeout(resolve, 1000, 'foo');
});

Promise.all([p1, p2, p3])
.then(valores => console.log('all', valores))
.catch((e => console.log('error en all', e)));

Promise.race([p1, p2, p3])
    .then(valor => console.log('race', valor))
    .catch(e => console.log('error en race', e));

Promise.any([p1, p2, p3])
    .then(valor => console.log({valor}))
    .catch(e => console.log({e}));

    /**
 * PROMESAS EN PARALELO (Métodos Estáticos)
 * ¿Por qué esperar una por una si puedes hacer todo a la vez?
 * Esto es eficiencia pura, Joseph.
 */

const consulta1 = new Promise((res) => setTimeout(() => res("Datos de Usuarios"), 2000));
const consulta2 = new Promise((res) => setTimeout(() => res("Datos de Ventas"), 1000));
const consulta3 = new Promise((res, rej) => setTimeout(() => rej("Error en Servidor 3"), 1500));

/**
 * 1. Promise.all([p1, p2, p3])
 * Es el "Todo o Nada". 
 * Si todas funcionan, devuelve un array con todos los resultados.
 * SI UNA FALLA, TODO EL GRUPO FALLA.
 */
Promise.all([consulta1, consulta2])
    .then(resultados => {
        console.log("Promise.all - Éxito total:", resultados); 
        // ["Datos de Usuarios", "Datos de Ventas"]
    })
    .catch(err => console.error("Promise.all - Falló una:", err));

/**
 * 2. Promise.allSettled([p1, p2, p3])
 * Este es más "democrático". No le importa si fallan o no.
 * Te devuelve el estado de cada una al final.
 */
Promise.allSettled([consulta1, consulta2, consulta3])
    .then(resultados => {
        console.log("Promise.allSettled - Reporte completo:");
        resultados.forEach(res => console.log(res.status, res.value || res.reason));
    });

/**
 * 3. Promise.race([p1, p2, p3])
 * Como su nombre dice, es una carrera. 
 * La que termine primero (ya sea éxito o error) es la que cuenta.
 */
Promise.race([consulta1, consulta2])
    .then(ganadora => {
        console.log("Promise.race - La más rápida fue:", ganadora);
    });

/**
 * 4. Promise.any([p1, p2, p3])
 * Busca la primera que tenga ÉXITO. 
 * Ignora los errores a menos que TODAS fallen.
 */
Promise.any([consulta3, consulta1])
    .then(primeraExitosa => {
        console.log("Promise.any - La primera que funcionó:", primeraExitosa);
    });