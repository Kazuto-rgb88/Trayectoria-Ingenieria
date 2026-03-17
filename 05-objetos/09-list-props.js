const punto = {
    x: 10,
    y: 15,
    dibujar() {
        console.log("dibujando")

    }
};
delete punto.dibujar;
if ("dibujar" in punto) {
    punto.dibujar();
}

console.log(Object.keys(punto)); // tiene que recibir un argumento
// Esto es for...of porque Object.keys() devuelve un ARRAY
for (let llave of Object.keys(punto)) {
    console.log(llave, punto[llave]);
}
for (let entry of Object.entries(punto)) {
    console.log(entry);
}

// Esto es for...in porque es directo en el OBJETO
for (let llave in punto) {
    console.log(llave, punto[llave]);
}
// cómo funciona esto?.
// supongamos que tenemos esto de aquí.
/**
 * const compras = {
 * pan: 2,
 * leche: 1.5,
 * huevos: 3
 * }
 * Object entries(compra) devuelve esto de aquí.
 * ["pan", 2]
 * ["leche", 1.5]
 * ["huevos", 3]
 * es un array de "paquetes" = cada paquete tiene [producto, precio]
 * sirve cuando necesitas tanto la llave como el valor al mismo tiempo
 */