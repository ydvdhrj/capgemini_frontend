let arr = [true, "hhhii", 123, null, undefined, {}, []]
console.log(arr);
console.log(typeof arr);
console.log(arr[0]);


arr.push(1000);
console.log(arr); //add values at the end

arr.unshift(2000);
console.log(arr); //add values at the start

arr.pop();
console.log(arr); //remove values from the end

arr.shift();
console.log(arr); //remove values from the start

// splice(position, number of elements to be removed, elements to be added)

arr.splice(2, 2, 3000);
console.log(arr); //remove values from the start

arr.splice(2, 0, 4000);
console.log(arr); //remove values from the start

// concat() method is used to merge two or more arrays

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

let arr4 = arr1.concat(arr2, arr3);
console.log(arr4); //merge two or more arrays

console.log(`the length of arr4 is : ${arr4.length}`)

//another way to crwate an array

let arr5 = new Array(1, 2, 3, 4, 5);
console.log(arr5);


let arr6 = Array.of(1, 2, 3, 4, 5, 6);
console.log(arr6);

// Array.from() method is used to create an array from an array-like object or iterable object
let arr7 = Array.from("hello");
console.log(arr7);

// Array.from() method is used with lambda function to create an array of specific length and fill it with values
let arr8 = Array.from({ length: 5 }, () => "hello");
console.log(arr8);



let obj = {
    name: "dheeraj",
    age: 21,
    city: "hyderabad",
}

console.log(obj);
console.log(typeof obj);

let obj2 = Object({
    name: "dheeraj",
    age: 21,
    city: "hyderabad",
})

console.log(obj2);
console.log(typeof obj2);

obj2.lang = "hindi";
console.log(obj2);

delete obj2.lang;
console.log(obj2);

let obj2keys = Object.keys(obj2);
console.log(obj2keys);


let obj2values = Object.values(obj2);
console.log(obj2values);


