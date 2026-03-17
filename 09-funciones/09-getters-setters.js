const usuario = {
    nombre: 'Chanchito',
    apellido: 'Feliz',
    get nombreCompleto() {
        return `${usuario.nombre} ${usuario.apellido}`
    },
    set nombreCompleto(valorobligatorio) {
        const [nombre, apellido] = valorobligatorio.split(' ');
        this.nombre = nombre;
        this.apellido = apellido;
    }
};

usuario.nombreCompleto = 'Hola mundo';
console.log(usuario.nombreCompleto);
// otro ejemplo para ver con get y set
const sistemaAudio = {
    // La propiedad real la ocultamos con un guion bajo (convención de ingenieros)
    _volumen: 50,

    // El GET: Cuando el usuario pide el volumen, se lo damos con un texto decorado
    get volumen() {
        return "El volumen actual es: " + this._volumen + "%";
    },

    // El SET: Aquí es donde tú, como ingeniero, ejerces el CONTROL
    set volumen(valor) {
        if (valor < 0) {
            console.log("Error: El volumen no puede ser menor a 0. Ajustando a 0.");
            this._volumen = 0;
        } else if (valor > 100) {
            console.log("Error: El volumen no puede ser mayor a 100. Ajustando a 100.");
            this._volumen = 100;
        } else {
            this._volumen = valor;
        }
    }
};

// --- PRUEBA DE CONTROL ---

// Intentamos poner un volumen absurdo
sistemaAudio.volumen = 500; 
// El SET interceptó el 500, vio que era mucho y puso 100.

// Leemos el valor usando el GET
console.log(sistemaAudio.volumen); // Imprime: "El volumen actual es: 100%"

// Intentamos poner un negativo
sistemaAudio.volumen = -20;
console.log(sistemaAudio.volumen); // Imprime: "El volumen actual es: 0%"