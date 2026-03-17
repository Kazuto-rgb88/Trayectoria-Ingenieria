/**
 * LECCIÓN 4: Polimorfismo
 * Un solo comando, múltiples ejecuciones según el tipo de objeto.
 */

function Entidad() {}
Entidad.prototype.render = function() {
    return "[ERROR]: No se puede renderizar una entidad genérica.";
};

// --- SUBCLASE 1: Usuario ---
function User(name) {
    this.name = name;
}
Object.setPrototypeOf(User.prototype, Entidad.prototype);

User.prototype.render = function() {
    return `<div>Usuario: ${this.name}</div>`;
};

// --- SUBCLASE 2: Producto ---
function Product(price) {
    this.price = price;
}
Object.setPrototypeOf(Product.prototype, Entidad.prototype);

Product.prototype.render = function() {
    return `<span>Precio: $${this.price}</span>`;
};

// --- LA MAGIA DEL POLIMORFISMO ---

// Tenemos una colección de diferentes tipos de objetos (Hijos de Entidad)
const elementos = [
    new User("Joseph"),
    new Product(1500),
    new User("Alexei")
];

// POLIMORFISMO EN ACCIÓN:
// No nos importa si es un usuario o un producto. 
// Todos tienen el método 'render()' pero cada uno lo hace a su "forma".
elementos.forEach(item => {
    // Aquí está el polimorfismo: una sola línea de código maneja múltiples formas.
    console.log(item.render());
});