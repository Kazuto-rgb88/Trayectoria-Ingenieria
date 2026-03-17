let collection = document.getElementsByTagName('p');
let list = document.querySelectorAll('p');
console.log(collection, list);

let item1 = collection.nameItem('Chanchito');
let item2 = collection.Item(3); // como un array, tienen índice cero
let item3 = collection[3];

// iterar elementos
for (let el of collection) 
    console.log(el);

// Array: nos muestra el objeto -> Array.from(collection).forEach(x => console.log(x));
// esto nos muestra el elemento mismo -> [...collection].forEach(x => console.log(x));
// let item1 = (3);
// let item2 = [3];
list.forEach(x => console.log(x));
// keys, entries, values devuelven iteradores, nunca un array
let entries = list.entries();
let keys = list.keys();
let values = list.values();