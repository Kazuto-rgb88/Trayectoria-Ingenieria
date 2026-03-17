/**
 * EJERCICIO 1: FUNCIÓN CONSTRUCTORA DE USUARIOS
 * Las funciones constructoras son como moldes de galletas: 
 * defines la forma una vez y creas tantos "usuarios" como necesites.
 */

function Usuario(nombre, apellido, fechaNacimiento, direccion, edad, pais, suscripcion) {
    // Usamos 'this' para asignar los valores al nuevo objeto que se creará
    this.nombre = nombre;
    this.apellido = apellido;
    this.fechaNacimiento = fechaNacimiento;
    this.direccion = direccion;
    this.edad = edad;
    this.paisDeNacimiento = pais;
    this.suscripcionActiva = suscripcion;
}

// Creación de instancias usando la palabra reservada 'new'
const usuario1 = new Usuario(
    "Chanchito", 
    "Feliz", 
    "10 de abril de 1992", 
    "Av. Siempre Viva 742", 
    31, 
    "México", 
    true
);

const usuario2 = new Usuario(
    "Chanchito", 
    "Triste", 
    "25 de junio de 1985", 
    "Calle Luna 123", 
    38, 
    "España", 
    false
);

const usuario3 = new Usuario(
    "Felipe", 
    "Schurmann", 
    "3 de septiembre de 2000", 
    "Boulevard del Sol 456", 
    23, 
    "Argentina", 
    true
);

// Salida por consola
console.log("--- Listado de Usuarios Registrados ---");
console.log(usuario1);
console.log(usuario2);
console.log(usuario3);