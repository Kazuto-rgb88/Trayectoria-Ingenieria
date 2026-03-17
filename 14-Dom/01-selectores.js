/**
 * SELECTORES DEL DOM
 * El DOM es la representación en memoria (objeto) de tu HTML.
 */

// 1. Seleccionar por ID (El más rápido y único)
// Corregido: 'getElementById' no lleva 's' porque los IDs son únicos.
let htmlElement = document.getElementById('cuerpo');

// 2. Seleccionar por Clase (HTMLCollection) parece un array pero no lo es
// Corregido: 'getElementsByClassName' (faltaba la 'n' en tu código)
// Ojo: Esto devuelve una colección "viva". Si borras un elemento del HTML, la lista se encoge sola.
let elementosRed = document.getElementsByClassName('red');

// 3. Seleccionar por Nombre (NodeList)
let elementosChanchito = document.getElementsByName("Chanchito");

// 4. Seleccionar por Etiqueta (HTMLCollection)
let parrafos = document.getElementsByTagName('p');

/**
 * LOS SELECTORES MODERNOS (QuerySelectors)
 * Son los más potentes porque usan sintaxis de CSS.
 */

// Trae solo el PRIMER elemento que encuentre
let el = document.querySelector('#cuerpo'); // ID
let primerParrafo = document.querySelector('p'); // Primer <p>

// Trae TODOS los elementos (NodeList estática)
let els = document.querySelectorAll('p'); 

/**
 * DIFERENCIA CRÍTICA: Live vs Static
 * plive: Si añades un <p> después, esta lista aumenta automáticamente.
 * pstatic: Si añades un <p> después, esta lista se queda igual que cuando se creó.
 */
let plive = document.getElementsByTagName('p');
let pstatic = document.querySelectorAll('p');

// 5. CREACIÓN DE ELEMENTOS
// Aquí es donde "rompes la pared": creas algo que no existía en el archivo .html original.
let nuevoP = document.createElement('p');
nuevoP.textContent = "Este párrafo nació desde JavaScript, no desde el HTML.";
document.body.append(nuevoP);

console.log("Colección Viva:", plive.length);
console.log("Colección Estática:", pstatic.length);