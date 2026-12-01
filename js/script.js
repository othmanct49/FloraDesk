import { getPlanet } from "./api.js"



export async function render(filter, roucherch, tri) {
    const category = filter
    const serch = roucherch.value.trim().toLowerCase() || ""
    const sort = tri.value || ""
    let plantFeltre = []
    if (category === "Toutes" ) {
         plantFeltre = await getPlanet(`plants?q=${serch}&${sort}`)
        return plantFeltre 
    }
    plantFeltre = await getPlanet(`plants?category=${category}&q=${serch}&${sort}`)
    return plantFeltre

}