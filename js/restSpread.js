// // rest
// function receiveValues(para1, para2, para3, ...para4) {
//     console.log(para1)
//     console.log(para2)
//     console.log(para3)
//     console.log(arguments)
//     console.log(para4)
// }

// receiveValues(1, 2, 3, 4, 23, 13, 43, 54, 12)


// // spead

// let fruits = ["banana", "apple", "mango", "pineapple"]
// let fruits2 = ["jack fruit", "kiwi", ...fruits]
// console.log(fruits2.flat())

// let fruits3 = [...fruits, ...fruits2, "grapes", "Lichi"]
// console.log(fruits3)

// // destructuring in javascript - array and object


// // array destructuring
// let arr1 = ["a", "b", "c", "d", "e"]


// let [s1, s2, s3, s4, s5] = arr1
// // console.log(s1)
// // console.log(s2)
// // console.log(s3)
// // console.log(s4)
// // console.log(s5)


// let [st1, st2, ...st3] = arr1
// console.log(st1)
// console.log(st2)
// console.log(st3)

// let info = {
//     name: "dheeraj",
//     city: "indore",
//     phone: 1234567890
// }

// // let { name, city, phone } = info
// // console.log(name)
// // console.log(city)
// // console.log(phone)

// let { name, ...abc } = info
// console.log(name)
// console.log(abc)


let arr = [[1, 2, 3], [4, 5, 6], {
    name: "dheeraj",
    obj: {
        college: "LPU"
    }
}, (a, b) => a + b]

let [[a, b, c], [d, e, f], { name: n, obj: { college } }, fn] = arr;
console.log(a);
// console.log(name); //if you renamed it you cant access it through name (keyname)
console.log(n);
console.log(college);
console.log(fn(1, 2));

