function Usuario() {
    // PRIVADO - La función log es secreta
    let log = function() {
        console.log("logging.....")
    }
    
    // PÚBLICO - El usuario puede usar esto
    this.name = "Nicolas";
    
    this.guardar = function () {
        log()  // ← Usa lo privado (porque está adentro)
        console.log("guardando...")
    }
}

const usuario = new Usuario;
usuario.guardar();
// Salida:
// logging.....
// guardando...

// ¿para qué sirve esto?, imaginemos un banco.
function CuentaBancaria() {
    let saldo = 5000;           // PRIVADO (secreto, nadie ve)
    
    this.depositar = function(cantidad) {
        saldo += cantidad;      // Solo el banco puede tocar el saldo
    }
    
    this.verSaldo = function() {
        return saldo;
    }
}

const miCuenta = new CuentaBancaria();
miCuenta.depositar(100);
console.log(miCuenta.verSaldo()); // 5100

// ❌ Alguien intenta hacer trampa:
miCuenta.saldo = 1000000;  // No funciona, saldo es privado
console.log(miCuenta.verSaldo()); // Sigue siendo 5100