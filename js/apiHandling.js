api01 = "https://api.escuelajs.co/api/v1/products";

// function fatchDataFromBakend() {
//     let promise = fetch(api01)
//     console.log(promise);
//     promise.then((response) => response.json())
//         .then((data) => console.log(data))
//         .catch((error) => console.log(error))
//         .finally(() => console.log("it is not dependent on resolve or reject"))


// }

// fatchDataFromBakend()


// async and await : it is the modern way to handling asynchronous operations

async function getDataFromBackend() {
    try {
        let response = await fetch(api01)
        console.log(response)
        let data = await response.json()
        console.log(data)
    }
    catch (error) {
        console.log(error)
    }
    finally {
        console.log("it is not dependent on resolve or reject")
    }

}

getDataFromBackend()



// axios - for handling apis (modern way) (combine both asynchronous operations + modern way for handling api)

// HTTPClient - for handling apis