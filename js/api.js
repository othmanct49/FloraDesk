const urlBasePlanet = "http://localhost:3000"

export async function request(method, route, body = null) {
    const option = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }

    }
    if (body !== null) {
        methodFetch.body = JSON.stringify(body)
    }
    const response = await fetch(`${urlBasePlanet}/${route}`, option)
    if (!response.ok) {
        throw new  Error ('conction failed , check coniction and try again ')
    }
    if (method = "DELETE" || response.status === 204) {
        return null 
    }
    return response.json()
}
export async function getCreatures(route) {
    const buttonStates = Array.from(tousButton, button => button.disabled);

    tousButton.forEach(button => {
        button.disabled = true;
    });
    const data = await request("GET", route)
    tousButton.forEach((button, index) => {
        button.disabled = buttonStates[index];
    });
    return Promise.all(data)
}
