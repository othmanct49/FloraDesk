import { affichez, loading, affichezError } from "./ui.js";
import { getPlanet } from "./api.js";
import { render } from "./script.js";
////====== DOM ===================================
const grid = document.querySelector('#plant-grid')
const filter = document.querySelector('#category-filter')
const tri = document.querySelector('#sort-select')
const serch = document.querySelector('#search-input')

////==============================================
let categoryActive = "Toutes"
let plant = []
//// =============== 
// //    affichez
////===============

try {
    plant = await getPlanet("plants")
}
catch (error) {
    affichezError(grid)
}
loading(120, grid)
affichez(plant, grid)

/// ======================
//         filter 
// =======================
filter.addEventListener('change', async event => {
    categoryActive = event.target.value
    plant = await render(categoryActive, serch, tri)
    affichez(plant, grid)
})
/// ======================
///        serch
/// ======================
serch.addEventListener('input', async event => {
    const serchValue = event.target
    plant = await render(categoryActive, serchValue, tri)
    affichez (plant , grid)
})
//// =====================
///        tri            
/// ======================
tri.addEventListener('change', async event => {
    const triActive = event.target
    plant = await render(categoryActive , serch , triActive)
    affichez(plant , grid)
})