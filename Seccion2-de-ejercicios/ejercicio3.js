// Ejercicio 3: Tenemos una promoción especial para usuarios VIP y queremos verificar si un usuario es VIP o no usando operadores de comparación.
const PlanUsuario = "free";

let esVIP = PlanUsuario === "VIP" || PlanUsuario === "Premium";
console.log(esVIP); // false
// bueno esto estuvo bien hecho pero fue demasiado complejo para el ejercicio, debió de ser más sencillo

const planUsuario = "pago"; 

const evaluacion1 = planUsuario === "free";
const evaluacion2 = planUsuario !== "free";

console.log(evaluacion1); // false
console.log(evaluacion2); // true

console.log("\nCopyright 2025");
console.log("holamundo.io");