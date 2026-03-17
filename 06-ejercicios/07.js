let objeto = {name: "Chanchito"};

function agregarId(obj) {
    if (typeof obj === "Object") {
        obj.id = Math.random;
    }

    return obj;
}

agregarId(objeto);
console.log(objeto);