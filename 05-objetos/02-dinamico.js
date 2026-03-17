const user = { id: 1, name: "Juan Perez" };

user.name = "Juan Gomez"; // Modificando una propiedad existente
user.age = 30; // Agregando una nueva propiedad
user.guardar = function () {
    console.log("Guardando usuario...", user.name);
} // Podemos agregar funciones también.

delete user.id; // Eliminando una propiedad

console.log(user);
// moraleja: No podemos modificar las propiedades de una constante pero sí los valores de un objeto.
// Podemos agregar, modificar y eliminar propiedades de un objeto dinámicamente.
//hay una forma de no modificiar ni agregar propiedades a un objeto:
Object.freeze(user); //con esto congelamos el objeto y no se pueden modificar sus propiedades.
Object.seal(user); //con esto no se pueden agregar ni eliminar propiedades, pero sí modificar las existentes.