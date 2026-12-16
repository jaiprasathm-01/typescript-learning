// function createUser(user: {firstName:string, lastName:string}){
function createUser(user: User){
    return `Hello ${user.firstName} ${user.lastName} ..!`;
}

function logUserDetails(user: User){
    // console.log(createUser(user));
    return `${createUser(user)}\nhere is your address :: \n${user.address?.addressline1}, ${user.address?.city}, ${user.address?.pincode}, ${user.address?.state}, \nmobile Number:: ${ user.mobileNumber}.`;
}

interface User{
    firstName:string,
    lastName:string,
    address?:Address,
    mobileNumber?:string
}
interface Address{
    addressline1: string,
    addressline2?: string,
    city: string;
    state: string;
    pincode: number;
}
let address1:Address = {addressline1:"123, periyar nagar", city: "kpm", pincode:638183, state: "Tamil Nadu"};
let user1: User = {firstName:"Jai",lastName: "prasath", address:address1, mobileNumber:"9876543210"}
let users: User[] = [user1];
console.log(logUserDetails(users[0]));