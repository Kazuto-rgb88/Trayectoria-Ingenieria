function CualEsMayor(a, b) {
    if (a > b) {
        return a;
    }
    else {
        return b;
    }
}
let mayor = CualEsMayor(10, 5);
console.log(mayor); // Debería imprimir 10
// Debería retornar el número mayor entre a y b
// una segunda forma de resolver es con el operador ternario:
function CualEsMayorTernario(a, b) {
    return (a > b) ? a : b;
}