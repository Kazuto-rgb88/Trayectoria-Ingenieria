/**
 * CLASE CON MÉTODOS PRIVADOS
 * El '#' hace que la propiedad o el método sea una "Caja Negra".
 */
class CajaFuerte {
  // Propiedad privada: Nadie puede ver el saldo desde fuera
  #pinSecreto;

  constructor(pinInicial) {
    this.#pinSecreto = pinInicial;
    this.abierta = false;
  }

  // MÉTODO PÚBLICO: Todo el mundo puede intentar usarlo
  intentarAbrir(pin) {
    if (this.#verificarPin(pin)) { // El objeto usa su método privado internamente
      this.abierta = true;
      console.log("Caja abierta correctamente.");
    } else {
      console.log("PIN incorrecto. Alerta de seguridad.");
    }
  }

  // MÉTODO PRIVADO: Solo la clase puede leer esto
  // Se pone el '#' antes del nombre
  #verificarPin(pin) {
    return pin === this.#pinSecreto;
  }
}

/**
 * PRUEBA DE SEGURIDAD
 */
const miCaja = new CajaFuerte(1234);

// 1. Intentamos usar el método público (FUNCIONA)
miCaja.intentarAbrir(1234); 

// 2. Intentamos hackear el método privado desde fuera (ERROR)
// miCaja.#verificarPin(1234); // -> JavaScript lanzará un error: "Private field must be declared in an enclosing class"

// 3. Intentamos ver el pin directamente (ERROR)
// console.log(miCaja.#pinSecreto); // -> No puedes leerlo, es privado.