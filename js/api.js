const urlBasePlanet = "http://localhost:3000"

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
  await request("DELET" , `plants/${id}`)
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
