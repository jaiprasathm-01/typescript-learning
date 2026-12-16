"use strict";
// class modifiers
class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const user = new User("alice", 34);
console.log(user.name);
console.log(user.age);
// we should not keep like change or modify any personal data directly.
user.name = "jai";
