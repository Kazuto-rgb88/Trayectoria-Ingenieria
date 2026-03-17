let user = {
    id: 1,
    email: "Pancho14@gmail.com",
    name: "Pancho Lopez",
    activo: true,
    recuperarClave: function () {
        console.log("recuperando clave...");
    }
};

let user1 = {
    id: 2,
    email: "Chanchito@holamundo.com",
    name: "chanchito feliz",
    activo: false,
    recuperarClave: function () {
        console.log("recuperando clave...");
    }
}; // aquí el código se vuelve repetitivo y difícil de mantener.

// Solución: Factory Function

function crearUsuario(name, email, id, activo) {
    return {
    email: "Pancho14@gmail.com",
    name: "Pancho Lopez",
    activo: true,
    recuperarClave: function () {
        console.log("recuperando clave...");
    }
};
    }
// cuál es la lección que sacamos de todo esto?
// 