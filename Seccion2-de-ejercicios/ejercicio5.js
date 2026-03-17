/**
 * EJERCICIO 5: MOSTRAR CONTENIDO A USUARIOS
 * Objetivo: Determinar el acceso a contenido basado en el paquete del usuario.
 */

// 1. Entrada: Definimos el paquete del usuario actual
// Puedes probar con: "ninguno", "free", "Nacional", "LATAM", "EUR", "AllAccess"
const paqueteUsuario = "AllAccess"; 

// 2. Lógica de acceso (Evaluaciones)

// Contenido libre: Todos pueden verlo (incluso sin cuenta)
const puedeVerLibre = true;

// Contenido free: Solo registrados (Cualquier plan que no sea "ninguno" o AllAccess)
const puedeVerFree = paqueteUsuario !== "ninguno" || paqueteUsuario === "AllAccess";

// Contenido EUR: Solo paquete EUR o AllAccess
const puedeVerEUR = paqueteUsuario === "EUR" || paqueteUsuario === "AllAccess";

// Contenido Nacional: Paquete Nacional, LATAM o AllAccess
const puedeVerNacional = paqueteUsuario === "Nacional" || paqueteUsuario === "LATAM" || paqueteUsuario === "AllAccess";

// Contenido Latinoamérica: Solo paquete LATAM o AllAccess
const puedeVerLatinoamerica = paqueteUsuario === "LATAM" || paqueteUsuario === "AllAccess";

// 3. Salidas por consola
console.log("Paquete del usuario:", paqueteUsuario);
console.log("--- Acceso a Contenidos ---");
console.log("Contenido Libre:", puedeVerLibre);
console.log("Contenido Free:", puedeVerFree);
console.log("Contenido EUR:", puedeVerEUR);
console.log("Contenido Nacional:", puedeVerNacional);
console.log("Contenido Latinoamérica:", puedeVerLatinoamerica);

// Sello de la casa
console.log("\nCopyright 2025");
console.log("holamundo.io");