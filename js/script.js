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
export async function calculKpis() {
    const planet = await getPlanet('plants')
    const plantInStock = planet.filter(element => element.quantity > 0)
    const qntInStock = plantInStock.reduce((somme, element) => somme + element.quantity , 0)
    const ValuerDuStock = plantInStock.reduce((somme, element) => somme + (element.quantity * element.price), 0)
    return  {plant:  plantInStock.length , qnt:  qntInStock , valueDS:  ValuerDuStock } 
   
        
}