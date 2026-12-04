import { key } from "./key.js"
const urlBasePlanet = "http://localhost:3000"
const metoBase = "https://www.meteosource.com/api/v1/free/"


export async function request (method, route, body = null) {
    const option = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }

    }
    if (body !== null) {
        option.body = JSON.stringify(body)
    }
    const response = await fetch(`${urlBasePlanet}/${route}`, option)
    if (!response.ok) {
        throw new Error('conction failed , check coniction and try again ')
    }
    if (method === "DELETE" || response.status === 204) {
        return null
    }
    return response.json()
}
export async function getPlanet(route) {
    const data = await request("GET", route)
    return Promise.all(data)
}
export async function getPlanetById(id) {
    const plant = await request("GET", `plants/${id}`)
    return plant
}
export async function createCreature(objet, route) {
    await request('POST', route, objet)
}
export async function updaitPlant(route, objet) {
    await request ("PUT" , route , objet)
}
export async function deletPlant(id) {
  await request("DELETE" , `plants/${id}`)
 }

export async function checkIfNamUsed(input) {
    const data = await getPlanet("plants")
    const justName = Promise.all(data.map(element => element.name))
    const checkIfUsed = (await justName).some(element => element.trim().toLowerCase() === input.trim().toLowerCase())
    if (checkIfUsed) {
        return false 
    }
    return true 
    
}

///======================================
///               mteo fetch 
///======================================
/////// fetch from city
export async function fondCity(input) {
    
    const response = await fetch(`${metoBase}find_places?text=${input}&key=${key}`)
    if (!response) {
        throw new Error ('fetch failed ')
    } 
    return response.json()
}

export async function getMteo(input) {
    const city = await fondCity(input)
    if (city.length === 0) {
        throw new Error ('city not fond!')
    }
    const response = await fetch(`https://www.meteosource.com/api/v1/free/point?place_id=${city[0].place_id}&sections=current&units=ca&key=${key}`)
    if (!response.ok) {
        throw new Error ('fetch failed!')
    } 
    const data = await response.json()
    console.log( data)
    const mteo = {
        temperature: data.current.temperature, 
        wind: data.current.wind.speed , 
        precipitation: data.current.precipitation.total
    }
    console.log (mteo)
  return mteo
    
}
