const api = "https://api.escuelajs.co/api/v1/products"

async function fetchData() {
    try {
        let response = await fetch(api)
        let data = await response.json()
        console.log(data)

        let searchData = null;
        function functionSearchData() {
            searchData = document.getElementById("search").data;
            for (let i = 0; i < data.length - 1; i++) {
                if (data[i].title == searchData) {

                    let tr01 = document.createElement("tr")

                    tr01.innerHTML = `
                <td>${data[i].id}</td>
                <td>${data[i].title}</td>
                <td>${data[i].price}</td>
                <td>${data[i].slug}</td>
                <td>${data[i].description}</td>
                `

                    document.getElementById("table").appendChild(tr01)
                }
                else {
                    document.getElementById("table").innerText = "data not found"
                }
            }
        }

        if (searchData == null) {
            for (let i = 0; i < data.length - 1; i++) {
                let tr01 = document.createElement("tr")

                tr01.innerHTML = `
                <td>${data[i].id}</td>
                <td>${data[i].title}</td>
                <td>${data[i].price}</td>
                <td>${data[i].slug}</td>
                <td>${data[i].description}</td>
                `

                document.getElementById("table").appendChild(tr01)
            }
        }
        else {
            for (let i = 0; i < data.length - 1; i++) {
                if (data[i].title == searchData) {

                    let tr01 = document.createElement("tr")

                    tr01.innerHTML = `
                <td>${data[i].id}</td>
                <td>${data[i].title}</td>
                <td>${data[i].price}</td>
                <td>${data[i].slug}</td>
                <td>${data[i].description}</td>
                `

                    document.getElementById("table").appendChild(tr01)
                }
                else {
                    document.getElementById("table").innerText = "data not found"
                }
            }
        }


    }
    catch (err) {
        console.log(err)
    }

}

fetchData()