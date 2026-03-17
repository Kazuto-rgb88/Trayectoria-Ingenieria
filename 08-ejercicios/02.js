function dividiendoPorTipo(arr) {
    return arr.reduce((acc, item) => {
        // 1. Detectamos el tipo
        const tipo = typeof item;

        // 2. Control de flujo: ¿A dónde va cada cosa?
        switch (tipo) {
            case "number":
                acc.numeros.push(item);
                break;
            case "string":
                acc.strings.push(item);
                break;
            case "object":
                acc.objetos.push(item);
                break;
        }

        // 3. ¡MUY IMPORTANTE!: Devolver la mochila para el siguiente paso
        return acc;
    }, { numeros: [], strings: [], objetos: [] }); // <--- Este es el valor inicial
}

const miArray = ["Hola", 12, "Mundo", {}, {id: 15}, ['lalala']];
const nuevoArray = dividiendoPorTipo(miArray);
console.log(nuevoArray);