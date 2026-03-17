function webserver(config) {
    const url = config.url;
    return url;
}

console.log(webserver({url: 'https://www.youtube.com/'}));

// 1. La forma antigua (Lo que te mostró Nico):
// Tienes que crear la variable manualmente. Si el objeto tiene 10 propiedades, 
// tendrías 10 líneas de código basura.
function webserverAntiguo(config) {
    const url = config.url;
    const port = config.port;
    return `Conectando a ${url}:${port}`;
}

// 2. Destructuring Básico (Dentro de la función):
// Abrimos el objeto 'config' y extraemos lo que queremos en una sola línea.
function webserverModerno(config) {
    const { url, port } = config; 
    return `Conectando a ${url}:${port}`;
}

// 3. Destructuring Pro (En los parámetros):
// Aquí es donde obtienes el CONTROL total. Desestructuramos el objeto 
// en el momento en que entra a la función. 
// No necesitas la variable 'config' para nada.
function webserverIngeniero({ url, port = 80, bucket = 'default' }) {
    // Fíjate que hasta pusimos valores por defecto por si faltan datos
    return `URL: ${url} | Puerto: ${port} | Bucket: ${bucket}`;
}

// --- PRUEBAS DE SISTEMA ---

const miConfig = {
    url: 'https://www.youtube.com/',
    port: 443,
    bucket: 's3-amazon'
};

// Pasamos el objeto entero, la función extrae lo que necesita
console.log(webserverIngeniero(miConfig));

// Si pasamos un objeto con solo la URL, el puerto usa el default (80)
console.log(webserverIngeniero({ url: 'https://google.com' }));