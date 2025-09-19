/**
 * 
 *
async function getData() {
    try {
        let response = await fetch("https://dummyjson.com/products", { "method": "GET" })
        if (!response.ok) {
            throw new Error("data not found")
        }
        let data = await response.json()
        printData(data)
    } catch (error) {
        console.log("Data Failed to fetch");

    }
}

function printData(data) {
    //table creation
    let table = document.createElement("table")
        //table heading creation
    let thead = document.createElement("thead")
    let trow = document.createElement("tr")
    let headings = ["id", "title", "price", "description", "category", "image"]
    headings.forEach(ele => {
            let th = document.createElement("th")
            th.innerText = ele
            trow.appendChild(th)
        })
        //table body creation

    let tbody = document.createElement("tbody")
    data.forEach(obj => {
        let tr = document.createElement("tr")
        for (let key in obj) {
            let td = document.createElement("td")
            if (key !== "rating") {
                if (key === "image") {
                    let img = document.createElement("img")
                    img.src = obj[key]
                    td.appendChild(img)
                    tr.appendChild(td)
                } else {
                    td.innerText = obj[key]
                    tr.appendChild(td)
                }
            }
        }
        tbody.appendChild(tr)
    })



    thead.appendChild(trow)
    table.append(thead, tbody)
        // table.appendChild(tbody)
    document.body.appendChild(table)
}
// printData()

getData()/*** */
/**
 * 
 * 
 */
function getWeather() {
    //getting data from the input
    let city = document.getElementById("city")
    showWeather(city.value)


}


async function showWeather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'ada199e1camshb81cf1938babb7fp1ee3cajsn1fa9c2dfe3d2',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if (!response) {
            throw new Error("wether not support");

        }
        const result = await response.json();
        getdata(result);
    } catch (error) {
        console.error(error);
    }
}

function getdata(result) {
    //accessing the element for append the data to the body
    let item = document.getElementById("main")
    item.innerHTML =
        `
    <p>${ result.name }</p> 
    <p>${ result.main.temp }</p>
    `
        // document.body.appendChild(item)

}