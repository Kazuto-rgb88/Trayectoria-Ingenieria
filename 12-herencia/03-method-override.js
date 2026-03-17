/**
 * LECCIÓN 3: Method Override
 * El arte de reemplazar un comando del sistema base por uno especializado.
 */

function Entidad() {}

// Definimos el comportamiento estándar del PADRE
Entidad.prototype.save = function () {
    return 'Guardando desde ENTIDAD (Sistema Base)...';
};

function User() {}

/**
 * AQUÍ OCURRE EL OVERRIDE:
 * El hijo (User) declara una función con el MISMO NOMBRE que el padre.
 */
User.prototype.save = function () {
    return 'Guardando desde USER (Sistema Especializado)...';
};

// Establecemos la herencia: User ahora es hijo de Entidad
Object.setPrototypeOf(User.prototype, Entidad.prototype);

const u = new User();

/**
 * LA PRUEBA DE FUEGO:
 * Aunque 'u' hereda de Entidad, al llamar a save(), 
 * JavaScript encuentra primero la versión de User.
 */
console.log(u.save()); // Resultado: "Guardando desde USER..."

/**
 * TU LÍNEA COMPLEJA: console.log(getProto(getProto(u)).save());
 * getProto(u) -> Es User.prototype (donde está el save del hijo)
 * getProto(getProto(u)) -> Es Entidad.prototype (donde está el save del PADRE)
 * * Al hacer eso, estás saltándote el override para forzar 
 * la ejecución del código original del padre.
 */