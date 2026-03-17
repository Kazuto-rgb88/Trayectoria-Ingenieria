// no sé que poner aquí.
// 1. EL PADRE: El plano general (Clase Base)
// Imagina que definimos qué es un "Usuario" en tu sistema.
class Usuario {
  constructor(nombre) {
    this.nombre = nombre;
  }

  // Este código solo se escribe UNA VEZ
  saludar() {
    console.log("Acceso concedido al sistema. Hola, " + this.nombre);
  }
}

// 2. EL HIJO: Hereda todo lo del padre (Reutilización real)
// Usamos 'extends' para decir que Ingeniero es un tipo de Usuario.
class Ingeniero extends Usuario {
  programar() {
    console.log(this.nombre + " está picando código ahora.");
  }
}

// 3. LA PRUEBA: Observa que no copiamos 'saludar' dentro de 'Ingeniero'
const joseph = new Ingeniero("Joseph");

// Usamos un método que Joseph NO TIENE escrito en su clase, 
// pero que HEREDÓ de su padre (Usuario).
joseph.saludar(); 

// Joseph también tiene sus propios métodos de hijo
joseph.programar();

/**
 * REFLEXIÓN PARA JOSEPH:
 * Si mañana queremos crear un "SensorMovimiento", solo extendemos de 
 * "SistemaSeguridad". No hay que volver a programar la lógica de 'estado' 
 * ni de 'nombre'. Eso es reutilizar de verdad, no copiar y pegar.
 */