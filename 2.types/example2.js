"use strict";
var myNumber = 1;
var myString = "hello";
var myBoolean = false;
myNumber = myString;
myString = myBoolean;
myBoolean = myNumber;
console.log(myNumber, myString, myBoolean);
