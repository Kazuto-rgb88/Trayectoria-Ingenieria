/**
 * EJERCICIO 6: VERSIÓN NICO (CORREGIDA)
 * Usando operador ternario para inicializar el acumulador.
 */

const miArray = [
    "Hola",
    12,
    true,
    "Mundo",
    {},
    { id: 15 },
    ['lala'],
];

function dividePorTipo(arr) {
    return arr.reduce((acc, el) => {
        let llave = typeof el;

        // Si acc[llave] existe, se mantiene. Si no, se crea el array []
        acc[llave] = acc[llave] ? acc[llave] : [];
        
        // CORRECCIÓN: Debemos pushear a acc[llave], no a acc directamente
        acc[llave].push(el);

        return acc;
    }, {});
}

const resultado = dividePorTipo(miArray);
console.log("Resultado corregido estilo Nico:");
console.log(resultado);

/* Salida esperada en consola:
  {
    string: ["Hola", "Mundo"],
    number: [12],
    boolean: [true],
    object: [{}, {id: 15}, ["lala"]]
  } */