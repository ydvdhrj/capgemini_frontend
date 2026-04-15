// nested function : when a function is defined inside another function

function outerFunction() {
    function innerFunction() {
        console.log("inner function");
    }
    innerFunction();
}

outerFunction();

// closure : when a function is defined inside another function and it has access to the outer function's variables

function outerFunction() {
    function innerFunction() {
        console.log("inner function");
    }
    return innerFunction;
}

let innerFunction = outerFunction();
innerFunction();


// function currying

function parent(value1, value2) {
    return function child(value3, value4) {
        return (value1 + value2) + (value3 + value4);
    }
}

let childFunction = parent(1, 2)(3, 4);
console.log(childFunction);


