const urlBasePlanet = "http://localhost:3000"

export async function request(method, route, body = null) {
    const option = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }

    }
    if (body !== null) {
        option.body = JSON.stringify(body)
    }
    const response = await fetch(`${route}`, option)
    if (!response.ok) {
        throw new Error('conction failed , check coniction and try again ')
    }
    if (method === "DELETE" || response.status === 204) {
        return null
    }
    return response.json()
}
export async function getPlanet(route) {
    const data = await request("GET", `${urlBasePlanet}/${route}`)
    return Promise.all(data)
}
