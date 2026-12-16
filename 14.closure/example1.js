"use strict";
// without closure
let counterValue = 0;
function incrementCounter() {
    counterValue++;
}
function getCountervalue() {
    return counterValue;
}
incrementCounter();
console.log(getCountervalue()); // 1
incrementCounter();
console.log(getCountervalue()); // 2
