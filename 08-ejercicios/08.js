const usuarios = [
    { edad: 18, nombre: 'Nico', plan: 'premium' },
    { edad: 33, nombre: 'Chanchito', plan: 'free' },
    { edad: 25, nombre: 'Fernanda', plan: 'gold' },
    { edad: 13, nombre: 'Felipe', plan: 'free' },
];

function prepararListaHtml(arr) {
    // 1. Filtramos y guardamos en una variable 'pagados'
    const pagados = arr.filter(u => u.plan !== 'free');

    // 2. Ordenamos el array 'pagados' de menor a mayor
    pagados.sort((a, b) => a.edad - b.edad);

    // 3. Creamos el array de strings HTML
    const listaLi = pagados.map(u => `  <li>${u.nombre}</li>`);

    // 4. Construimos la plantilla final
    const html = `
<ul>
${listaLi.join('\n')}
</ul>`;

    return html;
}

// Ejecutamos la función y mostramos el resultado
const resultado = prepararListaHtml(usuarios);
console.log(resultado);
// obtener los usuarios pago
// ordenar de menor a mayor por edad
// devolver el nombre del usuario
// crear una plantilla html
// imprimirla en consola.
/**
 * <ul>
 * <li></li> sacando a los usuarios free
 * </ul>
 */