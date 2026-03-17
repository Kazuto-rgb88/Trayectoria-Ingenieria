/**
 * 1. LA ENTIDAD PADRE
 * Es el molde base para cualquier cosa en el sistema (un usuario, un producto, etc.)
 */
function Entidad(entidad) {
    // Generamos un ID aleatorio para cualquier entidad
    this.id = Math.random().toString(20);
    this.entidad = entidad;
}

/**
 * 2. EL HIJO (User)
 * Aquí es donde ocurre la "magia" de la herencia manual.
 */
function User() {
    // Entidad.call(this, 'user') es como el super() que vimos antes.
    // Le dice a la función Entidad: "Oye, toma este objeto (this) 
    // y ejecútale tus propiedades (id y entidad)".
    Entidad.call(this, 'user');

    this.attrs = {
        name: 'Chanchito Feliz',
        email: 'Chanchitofeliz@holamundo.io'
    };
}

// 3. LA INSTANCIA
const u = new User();

/**
 * RESULTADO EN CONSOLA:
 * Verás que 'u' tiene:
 * - id: (generado por Entidad)
 * - entidad: 'user' (pasado a Entidad)
 * - attrs: (propios de User)
 */
console.log(u);