"use strict";
// with Inheritance
class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        return `Hello ${this.name}`;
    }
    getAge() {
        return this.age;
    }
}
class Person extends User {
    constructor(name, age) {
        super(name, age);
    }
}
class Admin extends User {
    role;
    constructor(name, age, role) {
        super(name, age);
        this.role = role;
    }
    greet() {
        return `hello ${this.name} role : ${this.role}`;
    }
    manageUser() {
        return `MAnage user Role ${this.role}`;
    }
}
let user1 = new User("Jai", 25);
let admin1 = new Admin("ADminJai", 26, "Administrator");
console.log(user1.greet());
console.log(user1.getAge());
console.log(admin1.greet());
console.log(admin1.manageUser());
