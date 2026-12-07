import { affichez, loading, affichezError, showMeteo, showKpis, showConsiel } from "./ui.js";
import { getPlanet, createCreature, updaitPlant, getPlanetById, deletPlant, checkIfNamUsed , getMteo } from "./api.js";
import { render, calculKpis } from "./script.js";
import { RegixCheck } from "./validation.js"
////====== DOM ===================================
const grid = document.querySelector('#plant-grid')
const filter = document.querySelector('#category-filter')
const tri = document.querySelector('#sort-select')
const search = document.querySelector('#search-input')
const buttonAjoute = document.querySelector('#btn-add-plant')
const closeForm = document.querySelector("#btn-close-dialog")
const anulerForm = document.querySelector("#btn-cancel-dialog")
const dialogForm = document.querySelector("#plant-dialog")
const form = document.querySelector('#plant-form')
const submitBtn = document.querySelector('#submitBtn')
const confirmation = document.querySelector("#confirm-dialog")
const meteoForm = document.querySelector("#weather-form")
const temp = document.querySelector("#weather-temp")
const wind = document.querySelector('#weather-wind')
const rain = document.querySelector('#weather-rain')
const meteoInput = document.querySelector('#city-input')
const meteoErour = document.querySelector("#weather-error")
const kpiReferences = document.querySelector("#kpi-references")
const kpiQuantity = document.querySelector("#kpi-quantity")
const kpiValue = document.querySelector("#kpi-value")
const conseil = document.querySelector("#weather-advice")
const weatherStatus = document.querySelector("#weather")


////==============================================
let categoryActive = "Toutes"
let plant = []
//// =============== 
// //    affichez
////===============

try {
    plant = await getPlanet("plants?_sort=name&_order=asc")
}
catch (error) {
    affichezError(grid)
}
loading(120, grid)
affichez(plant, grid, "Aucune plante")
////=================
///  AFICHEZ meteo 
///==================
try {
    const data = await getMteo("agadir")
    showMeteo(data, temp, wind, rain)
    showConsiel(data, conseil, weatherStatus )
} catch (error) {
    meteoErour.hidden = false
}


/// ======================
//         filter 
// =======================
filter.addEventListener('change', async event => {
    categoryActive = event.target.value
    plant = await render(categoryActive, search, tri)
    affichez(plant, grid, `Aucune plante dans la catégorie « ${categoryActive} »`)
})
/// ======================
///        serch
/// ======================
search.addEventListener('input', async event => {
    const searchValue = event.target
    plant = await render(categoryActive, searchValue, tri)
    affichez(plant, grid, `Aucune plante pour « ${searchValue.value} »`)
})
//// =====================
///        tri            
/// ======================
tri.addEventListener('change', async event => {
    const triActive = event.target
    plant = await render(categoryActive, search, triActive)
    affichez(plant, grid)
})
//// ====================
///      ajoute
///======================
// open form
buttonAjoute.addEventListener("click", event => {
    dialogForm.showModal()
})
// close form 
closeForm.addEventListener("click", event => {
    form.reset()
    if (submitBtn.dataset.id === "submit-plant") submitBtn.disabled = true
    if (submitBtn.dataset.id === "edit-plant") submitBtn.disabled = true
    dialogForm.close()
})
// anuler 
anulerForm.addEventListener("click", event => {
    dialogForm.close()
})
//////// test regix in real time
form.addEventListener("input", async event => {
    const inputEvent = event.target
    const inputId = inputEvent.id
    const inputName = inputEvent.name
    const inputValue = inputEvent.value
    const messageErreur = document.querySelector(`#${inputId}-error`)
    let check = RegixCheck(inputName, inputValue)
    
    if (inputName !== "scientificName" && inputName !== "image" && !inputValue) {
        messageErreur.textContent = `${inputEvent.name} est obligatoire`
        submitBtn.disabled = true
        return
    }
    if (!check) {
        messageErreur.textContent = "Format invalide"
        submitBtn.disabled = true
        return
    }
    if (inputName === "name") {
        let ifUsed = false
        try {
            ifUsed = await checkIfNamUsed(inputValue)
        }
        catch {
            affichezError(grid)
        }
        if (submitBtn.dataset.id === "submit-plant") {
            if (!ifUsed) {
                messageErreur.textContent = "Une plante avec ce nom existe déjà"
                submitBtn.disabled = true
                return

            }
        }


    }
    messageErreur.textContent = ""
    /// check all regix to inabel or disabel submit button 
    const listChek = ["name", "scientificName", "quantity", "price", "category", "exposition", "watering", "image"]
    let Cheker = false
    for (let name of listChek) {

        const valueInputToCheck = form.querySelector(`[name=${name}]`).value
        let rgixTest = RegixCheck(name, valueInputToCheck)
        if (rgixTest === true) {

            Cheker = true

        } else {
            Cheker = false
            break
        }
    }
    if (Cheker === false) {
        submitBtn.disabled = true
    }
    if (Cheker === true) {
        submitBtn.disabled = false
    }



})
//// =============================
////           submit 
//// ==============================
form.addEventListener('submit', async event => {
    if (submitBtn.dataset.id === "edit-plant" ) return
    event.preventDefault()


    const data = {
        id: `plt-${Date.now()}`,
        name: form.querySelector('[name="name"]').value,
        scientificName: form.querySelector('[name="scientificName"]').value,
        category: form.querySelector('[name="category"]').value,
        exposition: form.querySelector('[name="exposition"]').value,
        watering: form.querySelector('[name="watering"]').value,
        quantity: Number(form.querySelector('[name="quantity"]').value.replace(",", ".")),
        price: Number(form.querySelector('[name="price"]').value.replace(",", ".")),
        image: form.querySelector('[name="image"]').value || "https://placehold.co/600x450/eaf3de/3b6d11/png?text=Aucune+image"
    }
    try {
        await createCreature(data, "plants")
    }
    catch (error) {
        affichezError(grid)
    }
    try {
        plant = await getPlanet("plants")
    } catch {
        affichezError(grid)
    }
    affichez(plant, grid, "Aucune plante")
    renderKpis()





})
///=====================
///       edit 
///=====================
let idPlant;
grid.addEventListener('click', async event => {
    const eventTarget = event.target.closest('[data-action="edit"]')
    if (!eventTarget) return

    submitBtn.dataset.id = "edit-plant"
    dialogForm.showModal()
    submitBtn.disabled = false
    idPlant = eventTarget.dataset.id
    const plant = await getPlanetById(idPlant)
    let image = ""
    if (plant.image === "https://placehold.co/600x450/eaf3de/3b6d11/png?text=Aucune+image") {
        image = ""
    } else {
        image = plant.image
    }
    form.querySelector('[name="name"]').value = plant.name
    form.querySelector('[name="scientificName"]').value = plant.scientificName
    form.querySelector('[name="category"]').value = plant.category
    form.querySelector('[name="exposition"]').value = plant.exposition
    form.querySelector('[name="watering"]').value = plant.watering
    form.querySelector('[name="quantity"]').value = plant.quantity
    form.querySelector('[name="price"]').value = plant.price
    form.querySelector('[name="image"]').value = image

})
form.addEventListener('submit', async event => {
    if (submitBtn.dataset.id === "submit-plant") return

    
    
    
    event.preventDefault()
    const data = {
        id: idPlant ,
        name: form.querySelector('[name="name"]').value,
        scientificName: form.querySelector('[name="scientificName"]').value,
        category: form.querySelector('[name="category"]').value,
        exposition: form.querySelector('[name="exposition"]').value,
        watering: form.querySelector('[name="watering"]').value,
        quantity: Number(form.querySelector('[name="quantity"]').value.replace(",", ".")),
        price: Number(form.querySelector('[name="price"]').value.replace(",", ".")),
        image: form.querySelector('[name="image"]').value || "https://placehold.co/600x450/eaf3de/3b6d11/png?text=Aucune+image"
    }
    
    try {
        
        await updaitPlant(`plants/${idPlant}`, data)
        
    } catch {
        affichezError(grid) 
        return
    } 
    try {
        plant = await getPlanet("plants")
    } catch {
        affichezError(grid)
        return
    }
    affichez(plant, grid, "Aucune plante")
    renderKpis()
    submitBtn.dataset.id = "submit-plant"

})
///========================
///        delete
///========================
grid.addEventListener('click',  async event => {
    const eventTarget = event.target.closest('[data-action="delete"]')
    const idDelete = eventTarget.dataset.id
    if (!eventTarget) return 
    confirmation.showModal()
    const cancelBtn = document.querySelector('#btn-cancel-delete')
    cancelBtn.addEventListener('click', event => {
        confirmation.close()
        return
    }) 
    const confirmBtn = document.querySelector('#btn-confirm-delete')
    confirmBtn.addEventListener('click', async event => {
        try {

            await deletPlant(idDelete)

        } catch {
            affichezError(grid)
            confirmation.close()
            return
        } 
       
        confirmation.close()
    })
    try {
        plant = await getPlanet("plants")
    } catch {
        affichezError(grid)
        return
    }
    affichez(plant, grid, "Aucune plante")
    renderKpis()


})

//////////////////////// mteo
//////meteo from serch 
meteoForm.addEventListener('submit', async event => {
    event.preventDefault()
    meteoErour.hidden = true
    const cityInput = meteoForm.querySelector("#city-input").value.trim().toLowerCase()
    try {
        const data = await getMteo(cityInput)
        showMeteo(data, temp, wind, rain)
        showConsiel(data, conseil, weatherStatus)
        meteoForm.querySelector("#city-select").value = ""
    } catch (error) {
        meteoErour.hidden = false
    }
    
})
////// meteo from select 
meteoForm.addEventListener('change', async event => {
    meteoErour.hidden = true
    const cityEvent = event.target.closest("#city-select")
    if (!cityEvent) return
    const cityInput = cityEvent.value.trim().toLowerCase()
    
    try {
        const data = await getMteo(cityInput)
        showMeteo(data, temp, wind, rain)
        showConsiel(data, conseil, weatherStatus)
    } catch (error) {
        meteoErour.hidden = false
    }
    meteoInput.value = ""
})






///////==========================
//////         Kpis 
/////===========================
async function renderKpis() {
    const data = await calculKpis()
    showKpis( data , kpiReferences, kpiQuantity, kpiValue)
}

renderKpis()
