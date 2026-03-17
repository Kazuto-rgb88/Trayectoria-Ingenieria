let punto = {
    x: 10,
    y: 15,
};
// objetivo, clonar objeto
let clonePunto = Object.assign( {},punto, { z: 20});
console.log(punto, clonePunto);