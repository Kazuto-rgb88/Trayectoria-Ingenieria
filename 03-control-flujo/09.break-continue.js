// habrá momentos donde queramos interrumpir una iteración en un ciclo
// o saltarnos ciertas iteraciones basándonos en una condición, después de usar cualquier loop aprendido hasta ahora.
// para esto usamos las palabras clave "break" y "continue"
// "break" nos permite salir completamente de un loop cuando se cumple una condición específica
// "continue" nos permite saltar a la siguiente iteración del loop sin ejecutar el código restante en la iteración actual
let i = 0;
while (i < 6) {
    i++;
    if (i === 3) {
        continue; // saltamos el número 3
    } // lo que hace esto es que cuando llegeuemos al 3, no se ejecuta el console.log y pasa a la siguiente iteración
    if (i === 4) {
        break; // salimos del loop cuando i es 4
    }
    console.log(i); // imprime 1, 2, 4, 5, 6
}