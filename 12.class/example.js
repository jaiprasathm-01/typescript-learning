"use strict";
// without class
{
    function greetuser(User) {
        return `Hello ${User.name}`;
    }
    function getAge(User) {
        return User.age;
    }
    {
        let user1 = { name: "Jai", age: 25 };
        console.log(greetuser(user1));
        console.log(getAge(user1));
    }
    let user2 = { name: "Prasath", age: 26 };
    console.log(greetuser(user2));
    console.log(getAge(user2));
}
