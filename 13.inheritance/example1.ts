// without inheritance

class User{
    name: string;
    age: number;

    constructor(name:string, age:number){
        this.name = name;
        this.age = age;
    }

    greet(){
        return `Hello ${this.name}`;
    }
    getAge(){
        return this.age;
    }
}
class Admin{
    name: string;
    age: number;
    role: string
    constructor(name:string, age:number, role:string){
        this.name = name;
        this.age = age;
        this.role = role;
    }

    greet(){
        return `Hello ${this.name}`;
    }
    getAge(){
        return this.age;
    }
    manageRole(){
        return `Manage user Role ${this.role}`;
    }
}

let user1 = new User("Jai", 25);
let admin1 = new Admin("ADminJai", 26, "Administrator");

console.log(user1.greet());
console.log(user1.getAge());

console.log(admin1.greet());
console.log(admin1.manageRole());