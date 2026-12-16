// with class

class Users{
    name: string;
    age: number;
    mobile: string;

    constructor(name:string,age:number,mobile:string){
        this.name = name;
        this.age = age;
        this.mobile = mobile;
    }

    greet(){
        return `Hello ${this.name}`;
    }
    getAge(){
        return this.age;
    }
    getmobile(){
        return this.mobile;
    }
}

let user1 = new Users("Jai", 25, "9092216633");
console.log(user1.greet());
console.log(user1.getAge());
console.log(user1.getmobile());


let user2 = new Users("Prasath", 26, "9092216633");
console.log(user1.greet());
console.log(user1.getAge());
console.log(user1.getmobile());
