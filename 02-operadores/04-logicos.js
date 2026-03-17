// operadores lógicos
// nos ayudan a combinar expresiones booleanas. 
// estos operadores son muy útiles en estructuras de control como if, while, etc.
// estos son AND (y), OR (o) y NOT (no).
// AND se expresa así: &&
// OR se expresa así: ||
// NOT se expresa así: !

let mayorDeEdad = true;
let tieneLicencia = false;
console.log("operador de and", mayorDeEdad && tieneLicencia);   // false
// OR se escribe con alt + 124 || 
console.log("operador de or", mayorDeEdad || tieneLicencia);    // true
// NOT
console.log("operador de not", !mayorDeEdad);  // false
/**
 * ejemplo en la vida real
 * 
 * si una persona es mayor de edad Y tiene licencia, entonces puede conducir.
 * si una persona es mayor de edad O tiene permiso especial, entonces puede entrar al club.
 * si una persona NO es mayor de edad, entonces no puede beber alcohol.
 */