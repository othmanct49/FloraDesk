import { getPlanet } from "./api.js"



export async function render(filter, roucherch, tri) {
    const category = filter
    const search = roucherch.value.trim().toLowerCase() || "" 
    const sort = tri.value || ""
    let plantFeltre = []
    if (category === "Toutes" ) {
         plantFeltre = await getPlanet(`plants?q=${search}&${sort}`)
        return plantFeltre 
    }
    plantFeltre = await getPlanet(`plants?category=${category}&q=${search}&${sort}`)
    return plantFeltre

}