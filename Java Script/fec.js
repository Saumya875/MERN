// var globalVariable="I am a global variable";
// console.log(globalVariable);
// console.log(globalFunction);
// globalFunction();
// console.log("")
console.log(greeting);

let greeting = greet('Saumya');

function greet(name){
    return `Hello, $(name)`;
}

function execute(fn, name){
    fn(name);
}

function execute(fn, name){
    fn(name);
}

execute(sayHello);