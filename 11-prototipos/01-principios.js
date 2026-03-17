// un ejemplo de programación estructurada
let nombre = 'Hola';
let apellido = 'Mundo';

function getNombreCompleto(nombre, apellido) {
    return [nombre, apellido].join('');
};

let fullname = getNombreCompleto(nombre, apellido);

// un ejemplo de programación orientada a objetos (POO)
const user = {
    nombre: 'Hola',
    apellido: 'Mundo',
    getNombreCompleto(){
        return [this.nombre, this.apellido].join(' ');
    }
};

console.log(user.getNombreCompleto());

/**
 * LABORATORIO DE INGENIERÍA: SISTEMA DE SEGURIDAD SOBERANO
 * Objetivo: Aplicar Encapsulamiento, Herencia y Polimorfismo.
 */

// 1. ABSTRACCIÓN Y HERENCIA: Definimos una base para cualquier entidad del sistema.
function EntidadSeguridad(nombre) {
    this.nombre = nombre;
}

EntidadSeguridad.prototype.identificar = function() {
    console.log(`Auditoría: Identificando entidad "${this.nombre}"...`);
};

// 2. ENCAPSULAMIENTO: Creamos un Usuario con "datos protegidos".
function Usuario(nombre, claveSecreta) {
    // Heredamos nombre de EntidadSeguridad
    EntidadSeguridad.call(this, nombre);

    // Esta variable NO es accesible desde fuera del objeto directamente (Soberanía de datos)
    let _clave = claveSecreta; 

    // Interfaz pública para validar (Solo permitimos acceso controlado)
    this.validarAcceso = function(intento) {
        if (intento === _clave) {
            console.log(`[EXITO] Acceso concedido a ${this.nombre}.`);
            return true;
        } else {
            console.log(`[ALERTA] Intento fallido en la cuenta de ${this.nombre}.`);
            return false;
        }
    };
}

// Vinculamos el prototipo para la herencia
Usuario.prototype = Object.create(EntidadSeguridad.prototype);
Usuario.prototype.constructor = Usuario;

// 3. POLIMORFISMO: Creamos un Administrador que se identifica de forma distinta
function Administrador(nombre) {
    Usuario.call(this, nombre, "ROOT_KEY_99");
}

Administrador.prototype = Object.create(Usuario.prototype);
Administrador.prototype.constructor = Administrador;

// Redefinimos el método (Polimorfismo)
Administrador.prototype.identificar = function() {
    console.log(`Auditoría de NIVEL SUPERIOR: Acceso de Administrador: ${this.nombre}`);
};

/**
 * EJECUCIÓN DEL SISTEMA
 */

const userComun = new Usuario("Dimitri", "1234");
const adminSoberano = new Administrador("Nicolas");

// Prueba de Identificación (Polimorfismo)
userComun.identificar();   // Usa la versión base
adminSoberano.identificar(); // Usa la versión de Administrador

// Prueba de Encapsulamiento
console.log(userComun._clave); // Imprimirá 'undefined' -> Los datos están protegidos.
userComun.validarAcceso("1234"); // Acceso correcto a través de la interfaz oficial.