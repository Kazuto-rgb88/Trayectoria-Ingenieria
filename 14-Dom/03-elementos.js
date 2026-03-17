let el = document.createElement('p');

el.innerHTML = "Documento creado";

document.body.append(el);

// el.innerText = "<ul><li>Hola Mundo</li></ul>"
el.innerHTML = "<ul><li>Hola Mundo</li></ul>";

el.style = 'background-color: red; font-weight: bold;';
el.className = 'parrafo';
el.id = 'mi-parrafo';
// lo siguiente no sirve!
// el.mipropiedad = ´mi-propiedad'
el.setAttribute('mi propiedad', 'mipropiedad');
el.getAttribute('mipropiedad');
el.hasAttribute('mipropiedad');

/**
 * LECCIÓN: HTMLCollection vs NodeList
 * Objetivo: Entender cómo recorrer los elementos y su comportamiento dinámico.
 */

// 1. OBTENCIÓN DE DATOS
// HTMLCollection (VIVA): getElementsBy...
const coleccionViva = document.getElementsByTagName('p');

// NodeList (ESTÁTICA): querySelectorAll
const listaEstatica = document.querySelectorAll('p');

console.log('--- ESTADO INICIAL ---');
console.log(`Colección (viva): ${coleccionViva.length}`);
console.log(`Lista (estática): ${listaEstatica.length}`);

// 2. LA DIFERENCIA DEL "VIVO"
// Si creamos un nuevo elemento y lo inyectamos al cuerpo...
const pNuevo = document.createElement('p');
document.body.append(pNuevo);

console.log('--- DESPUÉS DE INYECTAR UN ELEMENTO ---');
// La colección se actualizó sola (auto-magic)
console.log(`Colección (viva): ${coleccionViva.length}`); 
// La lista se quedó con la "foto" original
console.log(`Lista (estática): ${listaEstatica.length}`); 

// 3. CÓMO RECORRERLOS (Iteración)

// A. NodeList: Es superior para programar porque tiene .forEach nativo.
console.log('Recorriendo NodeList:');
listaEstatica.forEach(parrafo => {
    parrafo.style.color = 'blue';
});

// B. HTMLCollection: NO tiene .forEach. 
// Intentar coleccionViva.forEach(...) daría un ERROR.
// Tienes dos opciones para el intercambio de valor:

// Opción 1: El viejo y confiable bucle 'for'
for (let i = 0; i < coleccionViva.length; i++) {
    console.log(`Elemento ${i}:`, coleccionViva[i]);
}

// Opción 2: El "Cast" (Convertirla en un Array real)
const arrayReal = Array.from(coleccionViva);
arrayReal.forEach(p => p.style.fontWeight = 'bold');

/**
 * RESUMEN PARA EL INGENIERO:
 * - Si necesitas que la lista se mantenga sincronizada con el HTML: HTMLCollection.
 * - Si quieres usar métodos modernos y evitar bugs de actualización inesperada: NodeList.
 * - Consejo: Casi siempre es mejor trabajar con NodeList (querySelectorAll).
 */