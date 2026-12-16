// with class modifiers

class User{
    private name:string;
    private age:number;

    constructor(name:string, age:number){
        this.name = name;
        this.age = age;
    }

    public getName(){
        return this.name;
    }
    getAge(){
        return this.age;
    }

    setName(name:string){
        console.log(`Name added ${name}`);
        this.name = name;
    }

    setAge(age:number){
        if(age < 0) console.log(`age should not be negative ${age}`);
        else {
            this.age = age;
            console.log(`age added ${age}`);
        }
    }
}

let user1 = new User("alice", 30);
console.log(user1.getName());
console.log(user1.getAge());

// user1.name = "Bob"; // we can't do this because name is private
let user2 = new User("", 0);
user2.setName("Bob");
user2.setAge(-34);

console.log(user2.getName());
console.log(user2.getAge());