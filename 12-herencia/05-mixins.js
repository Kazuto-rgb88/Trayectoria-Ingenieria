function mixin(Ctr, ...args) {
    Object.assign(Ctr.prototype, ...args);
}

let vuela = {
    vuela() {
        console.log('volando');
    }
}
let nada = {
    nada() {
        console.log('nadando');
    }
}
let banyo = {
    banyo() {
        console.log('iendo al baño');
    }
}
let camina = {
    camina() {
        console.log('caminando');
    }
}
// vuela, nada, camina, va al baño
function Pato() {
    this.name = 'patito';
}
mixin(Pato, nada, banyo, camina, vuela);

// camina, nada, va al baño
function Perro() {}
mixin(Perro, nada, banyo, camina);

// nada, va al baño
function Pez() {}
mixin(Pez, nada, banyo);

// vuela pero no nada, camina ni va al baño
function Avion() {}
mixin(Avion, vuela);
console.log(Avion.prototype, new Avion());