
// targetting the html element
// let h1 = document.getElementById("heading1")
// let h1 = document.getElementsByClassName("heading1")
// let h1 = document.getElementsByTagName("h1")
// let h1 = document.querySelectorAll("#heading1")
// let h1 = document.getElementsByName("heading1")
// let h1 = document.querySelector("#heading1") // querySelector is used to target the html element
// console.log(h1);

// change the content
// h1.innerText = `hello world. <br> this is 2nd saturday`
// h1.innerHTML = `hello world. <br> this is 2nd saturday`


let h1 = document.querySelector("#heading1")
console.log(h1)

// let p0 = document.getElementsByClassName("para1")
// console.log(p0[0])

// let p1 = document.getElementsByTagName("p")
// console.log(p1[0])

// let p2 = document.querySelectorAll(".para1")
// console.log(p2[0])

h1.style.backgroundColor = "red"
h1.style.color = "white"
h1.style.padding = "2px"
h1.style.textAlign = "center"

document.body.style.margin = 0
document.body.style.padding = 0

