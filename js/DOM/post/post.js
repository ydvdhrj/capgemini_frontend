
let likeCount = 0
let dislikeCount = 0

let likeBtn = document.getElementById("likeBtn")
let dislikeBtn = document.getElementById("dislikeBtn")

function increaseLike() {
    likeCount++
    console.log("like is increasing")
    console.log(likeCount)
    likeBtn.innerText = `👍 ${likeCount}`
}

function increaseDislike() {
    dislikeCount++
    console.log("dislike is increasing")
    console.log(dislikeCount)
    dislikeBtn.innerText = `👎 ${dislikeCount}`
}