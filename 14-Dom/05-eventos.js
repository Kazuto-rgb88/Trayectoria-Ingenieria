let form = document.createElement('from');
form.id = 'mi-formulario';
let input = document.createElement('input');
input.setAttribute('type', 'text');
let btn = document.createElement('button');
btn.innerText = 'Enviar';
form.append(input);
form.append(btn);

document.body.append(form);

form.onmouseenter = e => { // e es de event
    console.log('entra el mouse', e);
}

form.onmouseleave = e => {
    console.log('sale el mouse');
}

input.onfocus = e => {
    console.log('input con focus');
}

input.onblur = e => {
    console.log('input perdió el foco');
}

input.onchange = e => {
    console.log('valor cambia', e.target.value);
}

// btn.onclick = e => {
   // e.preventDefault();
  //  console.log('botón clickeado')
 // }
btn.addEventListener('click', e => {
    e.preventDefault();
    console.log('botón clickeado')
})

/**
 * EVENTOS DEL DOM
 * Objetivo: Reaccionar a las entradas del usuario (sensores).
 */

let form = document.createElement('form');
form.id = 'mi-formulario';

let input = document.createElement('input');
input.setAttribute('type', 'text');
input.setAttribute('placeholder', 'Escribe algo...');

let btn = document.createElement('button');
btn.innerText = 'Enviar';

form.append(input, btn);
document.body.append(form);

// 1. EVENTOS DE MOUSE (Interfaz física)
form.onmouseenter = e => console.log('Mouse entró al área del formulario');
form.onmouseleave = e => console.log('Mouse salió del área del formulario');

// 2. EVENTOS DE FOCO (Atención del sistema)
input.onfocus = e => console.log('El sistema espera entrada en el input');
input.onblur = e => console.log('El sistema perdió el foco del input');

// 3. EVENTOS DE TECLADO (Entrada de datos)
// Muy importante para validar qué escribe el usuario en tiempo real
input.onkeydown = e => {
    if (e.key === 'Enter') console.log('Usuario presionó Enter');
    console.log(`Tecla presionada: ${e.key}`);
};

// 4. EVENTOS DE FORMULARIO
// 'change' solo dispara cuando pierdes el foco después de cambiar
input.onchange = e => console.log('Valor final cambiado:', e.target.value);

// 'input' es superior: dispara con CADA letra que escribes
input.oninput = e => {
    console.log('Escribiendo en tiempo real:', e.target.value);
};

// 5. EVENTO DE ENVÍO (Submit)
// Es mejor escuchar el 'submit' del formulario que el 'click' del botón
form.onsubmit = e => {
    e.preventDefault(); // Detiene el comportamiento "burro" de recargar la página
    console.log('Datos enviados y validados:', input.value);
};

// 6. EVENTOS DEL SISTEMA (Ciclo de vida)
// Este es vital: se dispara cuando todo el HTML ha sido procesado
window.onload = () => {
    console.log('El DOM de la "Casa" está totalmente construido y listo.');
};

/**
 * ADDEVENTLISTENER vs ON[EVENT]
 * addEventListener es la mejor práctica porque permite añadir 
 * múltiples funciones al mismo evento sin sobrescribirlas.
 */
btn.addEventListener('click', () => {
    console.log('Registro de click secundario (Log de seguridad)');
});