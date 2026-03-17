let serialize = target => Array.from(target.elements).reduce((acc, el) => {
    if (!el.name) return acc;
    acc[el.name] = el.value;
    return acc;
}, {});

class User {
    static #url = 'https://jsonplaceholder.typicode.com/users';
    static #users = [];
    static #ul = document.createElement('ul');
    static #form = document.createElement('form');
    static #initialValues = {
        name: '',
        email: '',
    }

    constructor(data) {
        this.name = data.name;
        this.enamil = data.email;
    }

    static async getAll() {
        try {
            const response = await fetch(this.#url);
            if (!response.ok) throw response;
            this.#users = await response.json();
            return this.#users;
        } catch (e) {
            console.log('Error', e);
        }
    }

    static renderUser(u) {
        let li = document.createElement('li')
        li.innerText = u.name;
        return li
    }

    static render() {
        let users = this.#users;
        users.forEach(u => this.#ul.appendChild(this.renderUser(u)));

        return this.#ul;
    }

     static onsubmit(e) {
        e.preventDefault();
        let data = serialize(e.target);
        let user = new User(data);
        const errors = user.validate();
        if (Object.keys(errors).length > 0) {
            console.log(this);
            this.#form.innerHTML = this.formHTML({ data, errors })
            return;
        }
        user.save();
    }

    save() {
        return User.save(this);
    }

    static async save(user) {
        try {
            const response = await fetch(this.#url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user),
            });
            const data = await response.json();
            this.#users.unshift(data);
            this.#ul.prepend(this.renderUser(data));
        } catch (e) {
            console.log('Error', e);
        }
    }

    validate() {
        let errors = {};
        if (!this.name) {
            errors.name = 'Nombre es obligatorio es obligatorio';
        }
        if (!this.email) {
            errors.email = 'Correo es obligatorio';
        }
        return errors;
    }

    static formHTML({ data, errors }) {
        return `
        <form>
            <div>
                <label>Nombre:</label>
                <input name="name" values ="${data.name}" />
                ${errors.name || ''}
            </div>
            <div>
                <label>Correo:</label>
                <input name="email" values ="${data.name}" />
                ${errors.email || ''}
            </div>
            <inpu type="submit" value = "Enviar" />
        </form>
        `
    }

    static renderForm() {
        this.#form.onsubmit = this.onsubmit.bind(this);
        this.#form.innerHTML = this.formHTML();
            data: this.#initialValues
            errors: {}
        return this.#form;
    }
}

async function main() {
    const users = await User.getAll();
    const template = User.render(); // document.createElement
    const form = User.renderForm();
    document.body.insertAdjacentElement('afterbegin', template);
    document.body.insertAdjacentElement('afterbegin', form);
    
}

main();