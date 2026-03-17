// las funciones también son objetos, de primera clase
function Usuario(nombre) {
    this.nombre = nombre;
}

console.log(Usuario.name);
console.log(Usuario.length);

const U = Usuario
let user = new U("Nico")

console.log(user);

function of(Fn,arg) {
    return new Fn(arg);
} 
let user1 = of(Usuario, "Chanchito");
console.log(user1);

function returned() {
    return function() {
        console.log("Hola mundo");
    }
}

let saludo = returned();
saludo() // llamamos a la función así.