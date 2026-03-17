/**
 * CADENAS DE PROMESAS (Promise Chaining)
 * El arte de pasar la posta: el retorno de un .then() 
 * se convierte en la entrada del siguiente .then().
 */

// 1. Definición de las promesas (Los contratos)
let promesa1 = new Promise((res) => {
    // Simulamos que obtenemos un valor inicial (ej. un ID de usuario)
    res(12); 
});

let promesa2 = (valorRecibido) => {
    return new Promise((res) => {
        // Esta promesa toma un valor y le suma algo
        res(valorRecibido + 3); // 12 + 3 = 15
    });
};

/**
 * EXPLICACIÓN DE LA CADENA
 * Cada .then() es un eslabón. Si retornas algo dentro de un .then(), 
 * el siguiente .then() lo recibe "masticado".
 */

promesa1
    .then(valor => {
        console.log("Valor inicial capturado:", valor);
        
        // EVALUACIÓN LÓGICA (Condicional de flujo)
        if (valor > 10) {
            console.log("Condición cumplida. Pasando a la siguiente fase...");
            // MAGIA: Retornar una nueva promesa conecta la cadena
            return promesa2(valor); 
        } else {
            throw new Error("Valor demasiado bajo para continuar");
        }
    })
    .then(resultadoFinal => {
        // Este valor es el 'res' de promesa2
        console.log("Resultado de la cadena completa:", resultadoFinal);
        return "Proceso terminado con éxito";
    })
    .then(mensaje => {
        // Podemos seguir encadenando valores simples (no solo promesas)
        console.log("Notificación final:", mensaje);
    })
    .catch(err => {
        // Un solo catch al final atrapa errores de CUALQUIER eslabón anterior
        console.error("Fuga detectada en la tubería:", err);
    });