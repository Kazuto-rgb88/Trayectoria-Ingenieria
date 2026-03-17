let user = {
    email: "juan@correo.com",
    name: "Juan Perez",
    direccion: {
        calle : "Calle Falsa 123",
        ciudad : "Springfield",
        pais : "USA" // podemos poner objetos dentro de objetos jeje.
    },
    activo: true,
    recuperarClave: function () {
        console.log("recuperando clave...");
    }, // esto es una función anonima
     // esto no es correcto
}; // este estilo de programación se llama "programación orientada a objetos" (POO)
