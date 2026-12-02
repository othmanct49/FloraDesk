import { affichez, loading, affichezError } from "./ui.js";
import { getPlanet, createCreature, checkIfNamUsed } from "./api.js";
import { render } from "./script.js";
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
const form = document.querySelector("#plant-form")
const submitForm = document.querySelector("#btn-submit-plant")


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
affichez(plant, grid, "Aucune plante")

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
    console.log(inputName)
    console.log(inputValue)
    console.log(check)
    if (inputName !== "scientificName" && inputName !== "image" && !inputValue) {
        messageErreur.textContent = `${inputEvent.name} est obligatoire`
        submitForm.disabled = true
        return
    }
    if (!check) {
        messageErreur.textContent = "Format invalide"
        submitForm.disabled = true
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
        
        if (!ifUsed) {
            messageErreur.textContent = "Une plante avec ce nom existe déjà"
            submitForm.disabled = true
            return
            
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
        submitForm.disabled = true
    }
    if (Cheker === true) {
        submitForm.disabled = false
    }



})
//// =============================
////           submit 
//// ==============================
form.addEventListener('submit', async event => {
    event.preventDefault()


    const data = {
        id: `plt-${Date.now()}`,
        name: form.querySelector('[name="name"]').value,
        scientificName: form.querySelector('[name="scientificName"]').value,
        category: form.querySelector('[name="category"]').value,
        exposition: form.querySelector('[name="exposition"]').value,
        watering: form.querySelector('[name="watering"]').value,
        quantity: form.querySelector('[name="quantity"]').value,
        price: form.querySelector('[name="price"]').value,
        image: form.querySelector('[name="image"]').value || "https://placehold.co/600x450/eaf3de/3b6d11/png?text=Aucune+image"
    }
    try {
        await createCreature(  data , "plants")
    }
    catch (error) {
        affichezError(grid)
    }
    try {
        plant = getPlanet("plants")
    } catch {
        affichezError(grid)  
    }
    affichez(plant, grid, "Aucune plante")





})

