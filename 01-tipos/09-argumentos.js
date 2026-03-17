function suma(a, b) { // a y b son parámetros
    return a + b;
}

let resultado = suma(5); // los valores que les pasamos a las funciones que llamamos se llaman argumentos
console.log(resultado); // 5 es NaN porque b es undefined

// Solución 1: asignar un valor por defecto a b
function sumaConDefault(a, b = 0) {
    return a + b;
}

// La FUNCIÓN es la máquina.
// 'nombre' es el PARÁMETRO (el hueco que espera algo).
function saludar(nombre) {
    console.log("Hola " + nombre + ", ¡vas por buen camino!");
}

// Cuando LLAMAS a la función, pasas el ARGUMENTO.
// "Campeón" es el ARGUMENTO (el valor real).
saludar("Campeón");