"use strict";
var concantString = function (a, b, c = "cat") {
    return a + b + c;
};
console.log(concantString("a", "b", "c"));
console.log(concantString("a", "b"));
