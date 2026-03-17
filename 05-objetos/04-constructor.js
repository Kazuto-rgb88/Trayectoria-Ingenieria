function Usuario() {
    this.id = 1;
    this.recuperarClave = function () {
        console.log("recuperando Clave....")
    }
}

let usuario = new Usuario()

console.log(usuario);
// cuando tenemos una propiedad y a esta le asignamos una función, ya no se llaman funciones.
// de ahora en adelante se llaman métodos.
// un método fue una función que fue asignada a una propiedad de un objeto
