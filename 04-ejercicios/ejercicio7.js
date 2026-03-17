// esta es una calculadora de impuestos.
// crear un algoritmo que devuelva el precio de un producto más el impuesto aplicado.
let impuesto = 0.21; // 21% de impuesto
function PrecioCompleto(precio, impuesto) {

    
    return precio + (precio * impuesto);
}

let resultado = PrecioCompleto(100, 0.21);
console.log("Precio con impuesto:", resultado); // Debería imprimir 121