const api = "https://api.github.com/users"

async function fetchData() {
    try {
        let { data } = await axios.get(api)
        // console.log(dataInfo.data)
        console.log(data)
        document.write(data[0].id)
        document.write(data[0].login)
        document.write(data[0].avatar_url)
    }
    catch (error) {
        console.log(error)
    }

}

fetchData()