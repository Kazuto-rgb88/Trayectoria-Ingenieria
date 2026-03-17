function Usuario(name) {
    this.id = Math.random();
    this.name = name;
}
let user = new Usuario("Felipe");
let user1 = new Usuario("Chanchito");
console.log(user, user1);