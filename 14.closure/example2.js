"use strict";
// with closures
function createCounter() {
    let counterValue = 0;
    return {
        increment: function () {
            counterValue++;
        },
        getValue: function () {
            return counterValue;
        }
    };
}
const counter1 = createCounter();
const counter2 = createCounter();
counter1.increment();
console.log(`counter1 :: ${counter1.getValue()}`);
counter2.increment();
counter2.increment();
counter2.increment();
console.log(`counter2 :: ${counter2.getValue()}`);
