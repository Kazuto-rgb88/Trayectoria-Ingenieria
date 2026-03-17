class Entidad {
    constructor(id) {
        this.id = id;
        this.created_at = new Date();
    }

    save () {
        console.log('save en Entidad');
    }
}

class User extends Entidad {
    constructor(name) {
        super(1);
    }
    constructor (name) {
        this.name = name;
    }

    save() {
        super.save();
        console.log('save en user');
    }
}

const u = new User('Chanchito feliz')