// Ejercicio 4.
let alturaDeHabitacion = 4;
let anchoDeHabitacion = 3.8;

let areaDeHabitacion = alturaDeHabitacion * anchoDeHabitacion;
console.log("Área de la habitación:", areaDeHabitacion); // 15.2

let perimetroDeHabitacion = 2 * (alturaDeHabitacion + anchoDeHabitacion);
console.log("Perímetro de la habitación:", perimetroDeHabitacion); // 15.6

const UnaTonelada = areaDeHabitacion >= 15;
// estuvo más o menos, estuve meh, pero logré entender el concepto.
/**
 * EJERCICIO 4: ELEGIR UN AIRE ACONDICIONADO ADECUADO
 * Objetivo: Calcular el área y evaluar qué sistema de aire es el adecuado.
 */

// 1. Entradas (Medidas de la habitación)
const largo = 4;
const ancho = 3.8;

// 2. Cálculo del área
const areaHabitacion = largo * ancho; // Resultado: 15.2

// 3. Evaluaciones de capacidad (Booleano true/false)

// Adecuado para 1 tonelada: menor a 15 m2
const para1Tonelada = areaHabitacion < 15;

// Adecuado para 1.5 toneladas: desde 15 m2 Y menor a 25 m2
const para1punto5Toneladas = areaHabitacion >= 15 && areaHabitacion < 25;

// Adecuado para 2 toneladas: entre 25 m2 Y máximo 30 m2
const para2Toneladas = areaHabitacion >= 25 && areaHabitacion <= 30;

// 4. Salidas por consola
console.log("Área de la habitación:", areaHabitacion);
console.log("¿Es adecuada para 1 tonelada?:", para1Tonelada);
console.log("¿Es adecuada para 1.5 toneladas?:", para1punto5Toneladas);
console.log("¿Es adecuada para 2 toneladas?:", para2Toneladas);

// Sello de la casa
console.log("\nCopyright 2025");
console.log("holamundo.io");