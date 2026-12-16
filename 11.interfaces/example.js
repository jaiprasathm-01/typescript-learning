"use strict";
// function createUser(user: {firstName:string, lastName:string}){
function createUser(user) {
    return `Hello ${user.firstName} ${user.lastName} ..!`;
}
function logUserDetails(user) {
    // console.log(createUser(user));
    return `${createUser(user)}\nhere is your address :: \n${user.address?.addressline1}, ${user.address?.city}, ${user.address?.pincode}, ${user.address?.state}, \nmobile Number:: ${user.mobileNumber}.`;
}
let address1 = { addressline1: "123, periyar nagar", city: "kpm", pincode: 638183, state: "Tamil Nadu" };
let user1 = { firstName: "Jai", lastName: "prasath", address: address1, mobileNumber: "9876543210" };
let users = [user1];
console.log(logUserDetails(users[0]));
