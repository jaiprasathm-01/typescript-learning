var concantString = function (a: string, b: string , c: string = "cat"){
    return a + b + c;
}

console.log(concantString("a", "b", "c"));

console.log(concantString("a", "b"));
