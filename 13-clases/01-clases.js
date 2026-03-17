/**
 * 1. LA CLASE PADRE (El molde base)
 */
class EntidadSoberana {
  // El constructor es lo primero que se ejecuta cuando creas al "ser"
  constructor(nombre) {
    this.id = nombre;        // Guardamos el nombre
    this.estado = "Activo";  // Por defecto, todos nacen activos
  }

  // Esto es una acción (Método) que todos los hijos sabrán hacer
  presentarse() {
    return "Soy la entidad: " + this.id;
  }
}

/**
 * 2. LA HERENCIA (El hijo que mejora al padre)
 * 'extends' significa: "Copia todo lo de EntidadSoberana y tráelo aquí"
 */
class Ingeniero extends EntidadSoberana {
  constructor(nombre, lenguaje) {
    // 'super' es OBLIGATORIO. 
    // Le manda el 'nombre' al papá para que él lo guarde en 'this.id'
    super(nombre); 
    
    // El hijo tiene algo que el padre no: un lenguaje de programación
    this.lenguaje = lenguaje;
  }

  // Acción exclusiva del hijo
  trabajar() {
    return "Programando en " + this.lenguaje;
  }
}

/**
 * 3. EL USO (Instanciación)
 * Aquí es donde los planos se vuelven objetos reales en memoria
 */

// Creamos un nuevo objeto basado en el plano 'Ingeniero'
const miUsuario = new Ingeniero("Joseph", "JavaScript");

// Ahora 'miUsuario' tiene acceso a TODO:
console.log(miUsuario.presentarse()); // Viene del PADRE: "Soy la entidad: Joseph"
console.log(miUsuario.trabajar());    // Viene del HIJO: "Programando en JavaScript"
console.log(miUsuario.estado);      // Viene