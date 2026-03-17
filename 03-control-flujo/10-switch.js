// switch es una estructura de control que permite ejecutar diferentes bloques de código
// nos permite indicar al código donde queremos que se vaya en función del valor de una expresión
const fruta = "manzana";

switch (fruta) {
    case "manzana":
        console.log("Has elegido una manzana.");
        break;
    case "guardar":
        console.log("Guardando elección...");
        break;
    default:
        console.log("Fruta no reconocida.");
}
// el switch compara el valor de "fruta" con cada caso (case)
// cuando encuentra una coincidencia, ejecuta el bloque de código asociado a ese caso
// el break es importante para evitar que el código continúe ejecutándose en los siguientes casos
if (fruta === "manzana") {
    // código para manzana
} else if (fruta) {
    // código para guardar
}
// ¿qué diferencia hay entre usar switch y if else?
// el switch es más limpio y fácil de leer cuando se tienen múltiples condiciones basadas en el mismo valor
// mientras que if...else puede volverse complicado y difícil de seguir con muchas condiciones
// sin embargo, if...else es más flexible para evaluar condiciones más complejas que no se basan en un solo valor