// setInterval and setTimeout
// setIntervat( the task, time) : task will be executed every time after the given time interval

let count = 0
let interval = setInterval(() => {
    console.log("hello");
    count++;
    if (count == 3) {
        clearInterval(interval)
    }
}, 2000);

console.log("this is friday")
console.log("at 11:30")

// setTimeout( the task, time) : task will be executed only once after the given time interval

setTimeout(() => {
    console.log("hello from settimeout");
}, 2000);

console.log("this is april month");
console.log("at 11:30 date is 10")

// clear timeout : it is used to cancel the timeout

let timeout = setTimeout(() => {
    console.log("hello");
}, 2000);

clearTimeout(timeout);






// promise : it is used to handle the asynchronous operations
// it has 3 states : pending, fulfilled, rejected
// pending : it is the initial state of the promise
// fulfilled : it is the state of the promise when it is resolved
// rejected : it is the state of the promise when it is rejected

let promise = new Promise((resolve, reject) => {
    resolve("the promise is resolved");
    // reject("the promise is rejected")
})

console.log(promise)
promise.then((data) => { console.log(data) })
    .catch((error) => { console.log(error) })
    .finally(() => { console.log("it is not dependent on resolve or reject") })
