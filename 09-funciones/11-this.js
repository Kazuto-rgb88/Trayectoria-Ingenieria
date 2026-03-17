// this hace referencia a un objeto
// this hace referencia al objeto window, global (si no se encuentra en un objeto o función)
// con new hace referencia al objeto que será creado
const user = {
    name: 'Nicolas',
    login() {
        console.log(this);
    },
};
user.logout = function () {
    console.log(this);
}
user.login();

function Log(mensaje) {
    this.mensaje = mensaje;
    console.log(this);
}
/**
 * se crea un objeto literal del aire
 * se vincula este objeto a this
 * si vincula el prototipo
 * si no retorna nada, retornará this
 */
const l = new Log('Hola Mundo');
// contexto de this
const usuario = {
    nombre: 'Nicolas',
    ciudadanias: ['Chile', 'Colombia', 'New Zeeland'],
    mostrarCiudadanias() {
        this.ciudadanias.forEach(ciudadania => {
            console.log(this.nombre, ciudadania);
        })
    }
}
