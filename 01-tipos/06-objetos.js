let nombre = "Mochi"
let anime = "Spy x Family"
let edad = 25

let personaje = {
    nombre: "Mochi", // esto se le conoce como par llave-valor
    anime: "Spy x Family",
    edad: 25,
}

console.log(personaje);
console.log(personaje.nombre);
console.log(personaje["anime"]);

// por si acaso queremos modificar una propiedad
personaje.edad = 26
// para elminar una propiedad
delete personaje.anime;