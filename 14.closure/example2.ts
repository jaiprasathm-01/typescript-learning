// with closures

// actually this is also called encapsulation
function createCounter(){
    let counterValue = 0;
    return {
        increment: function(){
            counterValue++;
        },
        getValue: function(){
            return counterValue;
        },
        // we can able to add/update functions in future like we can add decrement function
        decrement: function(){
            counterValue--;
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
