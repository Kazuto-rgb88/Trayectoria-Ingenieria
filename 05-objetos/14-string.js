const saludo = "Hola Mundo!";

const despedida = new String("Chao Mundo: (");
console.log(typeof saludo);
console.log(typeof despedida);

console.log(saludo.length);
console.log(saludo.indexOf("Mu"));
console.log(saludo.includes("")); // devuelve true o false
console.log(saludo.includes("Mundo"));
console.log(saludo.replace("Mundo", "Mochi"));
console.log(saludo.toLowerCase());
console.log(saludo.toUpperCase());

console.log(saludo.substring(0, 3));
console.log(saludo.substr(2, 4));

const espacios = "  Hola    Mundo   !";
console.log(espacios.trim());
console.log(espacios.trimStart());
console.log(espacios.trimEnd());


