let listaDeUsuarios = ["Ana", "Luis", "Carlos", "Marta", "Sofía"];
let listaDeModeradores = ["Carlos", "Sofía"];
let listaDePropietarios = ["Ana"];
// verifiquemos los roles de los usuarios
console.log(listaDeUsuarios === listaDeModeradores); // false
console.log(listaDeUsuarios === listaDePropietarios); // false
console.log(listaDeModeradores === listaDePropietarios); // false

// Sello de la casa solicitado
console.log("\nCopyright 2025");
console.log("holamundo.io");

let usuario1 = "Ana";
"Ana" === listaDeModeradores[0] ? console.log(usuario1 + " es moderador") : console.log(usuario1 + " no es moderador");
let usuario2 = "Luis";
"Luis" === listaDeModeradores[0] ? console.log(usuario2 + " es moderador") : console.log(usuario2 + " no es moderador");
// todo esto no está mal, pero esto no fue lo que pidió el ejercicio
// el ejercicio pide usar operadores de comparación para obtener booleanos
// así que vamos a rehacerlo correctamente
/**
 * EJERCICIO 2: PERMISOS PARA LOS USUARIOS
 * Objetivo: Usar el operador lógico OR (||) para validar múltiples condiciones.
 */

// 1. Definimos los roles de los 3 usuarios de entrada
const rolUsuario1 = "moderador";
const rolUsuario2 = "usuario";
const rolUsuario3 = "propietario";

// 2. Función de evaluación lógica:
// "Tiene permiso si es moderador O si es propietario"
// Solo usamos comparaciones directas con strings.

// Evaluación 1: Moderador
console.log(rolUsuario1 === "moderador" || rolUsuario1 === "propietario"); // true

// Evaluación 2: Usuario
console.log(rolUsuario2 === "moderador" || rolUsuario2 === "propietario"); // false

// Evaluación 3: Propietario
console.log(rolUsuario3 === "moderador" || rolUsuario3 === "propietario"); // true

// Sello de la casa
console.log("\nCopyright 2025");
console.log("holamundo.io");