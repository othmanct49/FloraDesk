

export function affichez(planet, dom, message) {
    const imageVide = "https://placehold.co/600x450/eaf3de/3b6d11/png?text=Aucune+image"
    dom.textContent = ''
    if (planet.length === 0) {
        const messageaccun = document.createElement('li')
        messageaccun.classList.add ("col-span-full", "flex", "flex-col", "items-center", "gap-2", "rounded", "border", "border-dashed", "border-line-strong", "bg-white", "px-4", "py-8", "text-center")
        const icon = document.createElement('i')
        icon.classList.add("ti", "ti-leaf", "text-[2rem]", "text-ink-muted")
        icon.setAttribute("aria-hidden", "true")
        const textMessage = document.createElement('p')
        textMessage.classList.add("font-serif", "text-xl")
        textMessage.textContent = message
        messageaccun.append(icon, textMessage)
        dom.append(messageaccun)






        return
    }

    dom.textContent = ''
    planet.forEach(element => {

        if (element.quantity === 0) {
            const li = document.createElement('li')
            const article0q = document.createElement('article')
            article0q.dataset.id = element.id
            article0q.classList.add("is-sold-out", "group/card", "relative", "flex", "h-full", "flex-col", "rounded", "border", "border-line-strong", "bg-white", "p-3", "transition", "hover:-translate-y-0.5", "hover:border-ink-soft", "[&.is-sold-out]:border-dashed", "[&.is-sold-out]:border-ink-muted")
            const quantity0 = document.createElement('p')
            quantity0.classList.add("absolute", "top-6", "-right-1.5", "z-10", "hidden", "rotate-8", "border-2", "border-ink", "bg-ink", "px-2", "py-0.5", "text-[0.6875rem]", "font-medium", "tracking-wider", "text-paper", "uppercase", "group-[.is-sold-out]/card:block")
            quantity0.textContent = "Épuisé"
            const divimage0 = document.createElement('div')
            divimage0.classList.add("aspect-[4/3]", "overflow-hidden", "border", "border-dashed", "border-line-strong", "bg-leaf-50")
            const image0 = document.createElement('img')
            image0.src = element.image || imageVide
            image0.alt = element.name
            image0.setAttribute("loading", "lazy")
            image0.classList.add("size-full", "object-cover", "group-[.is-sold-out]/card:opacity-50", "group-[.is-sold-out]/card:grayscale")
            divimage0.appendChild(image0)
            //==================================================== cardBody
            const cardBody = document.createElement('div')
            cardBody.classList.add("flex-1", "pt-3", "group-[.is-sold-out]/card:opacity-70")
            //========= category =====
            const category0 = document.createElement('p')
            category0.classList.add("cat-label")
            category0.dataset.category = element.category
            category0.textContent = `${element.category} · ${element.id}`
            //========= name =========
            const name0 = document.createElement('h3')
            name0.classList.add("font-serif", "text-xl", "leading-snug")
            name0.textContent = element.name
            //==== scientificName ====
            const scientificName0 = document.createElement('p')
            scientificName0.classList.add("font-serif", "text-ink-soft", "italic")
            scientificName0.textContent = element.scientificName
            cardBody.append(category0, name0, scientificName0)
            //==================================================== cardFooter
            const cardFooter = document.createElement('div')
            cardFooter.classList.add("mt-3", "flex", "items-center", "justify-between", "gap-2", "border-t", "border-line", "pt-2")
            //========= cardStats =====
            const cardStats = document.createElement('p')
            cardStats.classList.add("flex", "flex-wrap", "gap-x-3", "gap-y-1", "text-[0.8125rem]", "text-ink-soft", "tabular-nums")
            //========= exposition ====
            const exposition0 = document.createElement('span')
            const sunIcon = document.createElement('i')
            sunIcon.classList.add("ti", "ti-sun")
            sunIcon.setAttribute("aria-hidden", "true")
            exposition0.append(sunIcon, ` ${element.exposition}`)
            //========= watering ======
            const watering0 = document.createElement('span')
            const dropIcon = document.createElement('i')
            dropIcon.classList.add("ti", "ti-droplet")
            dropIcon.setAttribute("aria-hidden", "true")
            watering0.append(dropIcon, ` ${element.watering}`)
            //========= quantity ======
            const quantityText0 = document.createElement('span')
            quantityText0.classList.add("font-medium", "text-ink")
            quantityText0.textContent = `${element.quantity} u.`
            //========= price =========
            const price0 = document.createElement('span')
            price0.classList.add("text-ink-muted", "line-through")
            price0.textContent = `${element.price} DH`

            cardStats.append(exposition0, watering0, quantityText0, price0)
            //========= cardActions ===
            const cardActions = document.createElement('div')
            cardActions.classList.add("flex", "gap-1")
            //========= edit ==========
            const btnEdit = document.createElement('button')
            btnEdit.type = "button"
            btnEdit.classList.add("btn-icon")
            btnEdit.dataset.action = "edit"
            btnEdit.setAttribute("aria-label", `Modifier ${element.name}`)
            btnEdit.dataset.id = element.id
            const editIcon = document.createElement('i')
            editIcon.classList.add("ti", "ti-edit")
            editIcon.setAttribute("aria-hidden", "true")
            btnEdit.append(editIcon)
            //========= delete ========
            const btnDelete = document.createElement('button')
            btnDelete.type = "button"
            btnDelete.classList.add("btn-icon", "btn-icon-danger")
            btnDelete.dataset.id = element.id
            btnDelete.dataset.action = "delete"
            btnDelete.setAttribute("aria-label", `Supprimer ${element.name}`)
            const deleteIcon = document.createElement('i')
            deleteIcon.classList.add("ti", "ti-trash")
            deleteIcon.setAttribute("aria-hidden", "true")
            btnDelete.append(deleteIcon)

            cardActions.append(btnEdit, btnDelete)
            cardFooter.append(cardStats, cardActions)
            //==================================================== assemblage
            article0q.append(quantity0, divimage0, cardBody, cardFooter)
            li.append(article0q)
            dom.append(li)
        } else if (element.quantity <= 5) {
            const li = document.createElement('li')
            const article5q = document.createElement('article')
            article5q.dataset.id = element.id
            article5q.classList.add("is-critical", "group/card", "relative", "flex", "h-full", "flex-col", "rounded", "border", "border-line-strong", "bg-white", "p-3", "transition", "hover:-translate-y-0.5", "hover:border-ink-soft", "[&.is-critical]:border-danger")
            const quantity5 = document.createElement('p')
            quantity5.classList.add("absolute", "top-6", "-right-1.5", "z-10", "hidden", "rotate-8", "border-2", "border-danger", "bg-white", "px-2", "py-0.5", "text-[0.6875rem]", "font-medium", "tracking-wider", "text-danger", "uppercase", "group-[.is-critical]/card:block")
            quantity5.textContent = "Stock critique"
            const divimage5 = document.createElement('div')
            divimage5.classList.add("aspect-[4/3]", "overflow-hidden", "border", "border-dashed", "border-line-strong", "bg-leaf-50")
            const image5 = document.createElement('img')
            image5.src = element.image || imageVide
            image5.alt = element.name
            image5.setAttribute("loading", "lazy")
            image5.classList.add("size-full", "object-cover")
            divimage5.appendChild(image5)
            //==================================================== cardBody
            const cardBody = document.createElement('div')
            cardBody.classList.add("flex-1", "pt-3")
            //========= category =====
            const category5 = document.createElement('p')
            category5.classList.add("cat-label")
            category5.dataset.category = element.category
            category5.textContent = `${element.category} · ${element.id}`
            //========= name =========
            const name5 = document.createElement('h3')
            name5.classList.add("font-serif", "text-xl", "leading-snug")
            name5.textContent = element.name
            //==== scientificName ====
            const scientificName5 = document.createElement('p')
            scientificName5.classList.add("font-serif", "text-ink-soft", "italic")
            scientificName5.textContent = element.scientificName
            cardBody.append(category5, name5, scientificName5)
            //==================================================== cardFooter
            const cardFooter = document.createElement('div')
            cardFooter.classList.add("mt-3", "flex", "items-center", "justify-between", "gap-2", "border-t", "border-line", "pt-2")
            //========= cardStats =====
            const cardStats = document.createElement('p')
            cardStats.classList.add("flex", "flex-wrap", "gap-x-3", "gap-y-1", "text-[0.8125rem]", "text-ink-soft", "tabular-nums")
            //========= exposition ====
            const exposition5 = document.createElement('span')
            const sunIcon = document.createElement('i')
            sunIcon.classList.add("ti", "ti-sun")
            sunIcon.setAttribute("aria-hidden", "true")
            exposition5.append(sunIcon, ` ${element.exposition}`)
            //========= watering ======
            const watering5 = document.createElement('span')
            const dropIcon = document.createElement('i')
            dropIcon.classList.add("ti", "ti-droplet")
            dropIcon.setAttribute("aria-hidden", "true")
            watering5.append(dropIcon, ` ${element.watering}`)
            //========= quantity ======
            const quantityText5 = document.createElement('span')
            quantityText5.classList.add("group-[.is-critical]/card:font-medium", "group-[.is-critical]/card:text-danger")
            quantityText5.textContent = `${element.quantity} u.`
            //========= price =========
            const price5 = document.createElement('span')
            price5.classList.add("font-medium", "text-ink")
            price5.textContent = `${element.price} DH`

            cardStats.append(exposition5, watering5, quantityText5, price5)
            //========= cardActions ===
            const cardActions = document.createElement('div')
            cardActions.classList.add("flex", "gap-1")
            //========= edit ==========
            const btnEdit = document.createElement('button')
            btnEdit.type = "button"
            btnEdit.classList.add("btn-icon")
            btnEdit.dataset.action = "edit"
            btnEdit.dataset.id = element.id
            btnEdit.setAttribute("aria-label", `Modifier ${element.name}`)
            const editIcon = document.createElement('i')
            editIcon.classList.add("ti", "ti-edit")
            editIcon.setAttribute("aria-hidden", "true")
            btnEdit.append(editIcon)
            //========= delete ========
            const btnDelete = document.createElement('button')
            btnDelete.type = "button"
            btnDelete.classList.add("btn-icon", "btn-icon-danger")
            btnDelete.dataset.id = element.id
            btnDelete.dataset.action = "delete"
            btnDelete.setAttribute("aria-label", `Supprimer ${element.name}`)
            const deleteIcon = document.createElement('i')
            deleteIcon.classList.add("ti", "ti-trash")
            deleteIcon.setAttribute("aria-hidden", "true")
            btnDelete.append(deleteIcon)

            cardActions.append(btnEdit, btnDelete)
            cardFooter.append(cardStats, cardActions)
            //==================================================== assemblage
            article5q.append(quantity5, divimage5, cardBody, cardFooter)
            li.append(article5q)
            dom.append(li)
        } else {
            const li = document.createElement('li')
            const article = document.createElement('article')
            article.dataset.id = element.id
            article.classList.add("group/card", "relative", "flex", "h-full", "flex-col", "rounded", "border", "border-line-strong", "bg-white", "p-3", "transition", "hover:-translate-y-0.5", "hover:border-ink-soft")
            const divimage = document.createElement('div')
            divimage.classList.add("aspect-[4/3]", "overflow-hidden", "border", "border-dashed", "border-line-strong", "bg-leaf-50")
            const image = document.createElement('img')
            image.src = element.image || imageVide
            image.alt = element.name
            image.setAttribute("loading", "lazy")
            image.classList.add("size-full", "object-cover")
            divimage.appendChild(image)
            //==================================================== cardBody
            const cardBody = document.createElement('div')
            cardBody.classList.add("flex-1", "pt-3")
            //========= category =====
            const category = document.createElement('p')
            category.classList.add("cat-label")
            category.dataset.category = element.category
            category.textContent = `${element.category} · ${element.id}`
            //========= name =========
            const name = document.createElement('h3')
            name.classList.add("font-serif", "text-xl", "leading-snug")
            name.textContent = element.name
            //==== scientificName ====
            const scientificName = document.createElement('p')
            scientificName.classList.add("font-serif", "text-ink-soft", "italic")
            scientificName.textContent = element.scientificName
            cardBody.append(category, name, scientificName)
            //==================================================== cardFooter
            const cardFooter = document.createElement('div')
            cardFooter.classList.add("mt-3", "flex", "items-center", "justify-between", "gap-2", "border-t", "border-line", "pt-2")
            //========= cardStats =====
            const cardStats = document.createElement('p')
            cardStats.classList.add("flex", "flex-wrap", "gap-x-3", "gap-y-1", "text-[0.8125rem]", "text-ink-soft", "tabular-nums")
            //========= exposition ====
            const exposition = document.createElement('span')
            const sunIcon = document.createElement('i')
            sunIcon.classList.add("ti", "ti-sun")
            sunIcon.setAttribute("aria-hidden", "true")
            exposition.append(sunIcon, ` ${element.exposition}`)
            //========= watering ======
            const watering = document.createElement('span')
            const dropIcon = document.createElement('i')
            dropIcon.classList.add("ti", "ti-droplet")
            dropIcon.setAttribute("aria-hidden", "true")
            watering.append(dropIcon, ` ${element.watering}`)
            //========= quantity ======
            const quantityText = document.createElement('span')
            quantityText.textContent = `${element.quantity} u.`
            //========= price =========
            const price = document.createElement('span')
            price.classList.add("font-medium", "text-ink")
            price.textContent = `${element.price} DH`

            cardStats.append(exposition, watering, quantityText, price)
            //========= cardActions ===
            const cardActions = document.createElement('div')
            cardActions.classList.add("flex", "gap-1")
            //========= edit ==========
            const btnEdit = document.createElement('button')
            btnEdit.type = "button"
            btnEdit.classList.add("btn-icon")
            btnEdit.dataset.action = "edit"
            btnEdit.dataset.id = element.id
            btnEdit.setAttribute("aria-label", `Modifier ${element.name}`)
            const editIcon = document.createElement('i')
            editIcon.classList.add("ti", "ti-edit")
            editIcon.setAttribute("aria-hidden", "true")
            btnEdit.append(editIcon)
            //========= delete ========
            const btnDelete = document.createElement('button')
            btnDelete.type = "button"
            btnDelete.classList.add("btn-icon", "btn-icon-danger")
            btnDelete.dataset.action = "delete"
            btnDelete.dataset.id = element.id
            btnDelete.setAttribute("aria-label", `Supprimer ${element.name}`)
            const deleteIcon = document.createElement('i')
            deleteIcon.classList.add("ti", "ti-trash")
            deleteIcon.setAttribute("aria-hidden", "true")
            btnDelete.append(deleteIcon)

            cardActions.append(btnEdit, btnDelete)
            cardFooter.append(cardStats, cardActions)
            //==================================================== assemblage
            article.append(divimage, cardBody, cardFooter)
            li.append(article)
            dom.append(li)
        }
    });

}
export function loading(number, grid) {
    grid.textContent = ""
    for (let i = 0; i <= number; i++) {
        grid.insertAdjacentHTML('beforeend', `  <li class="sr-only" role="status">Chargement de l'inventaire…</li>

        <!-- skeleton -->
        <li aria-hidden="true">
          <div class="flex h-full animate-pulse flex-col rounded border border-line bg-white p-3">
            <!-- image -->
            <div class="aspect-[4/3] bg-leaf-50"></div>
            <div class="flex-1 space-y-2 pt-3">
              <!-- category -->
              <div class="h-2.5 w-1/3 rounded bg-line"></div>
              <!-- name -->
              <div class="h-5 w-2/3 rounded bg-line"></div>
              <!-- scientificName -->
              <div class="h-4 w-1/2 rounded bg-line"></div>
            </div>
            <div class="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2">
              <!-- exposition, watering, quantity, price -->
              <div class="h-3.5 w-3/5 rounded bg-line"></div>
              <!-- edit, delete -->
              <div class="flex gap-1">
                <div class="size-9 rounded-lg bg-line"></div>
                <div class="size-9 rounded-lg bg-line"></div>
              </div>
            </div>
          </div>
        </li>`)
    }
}
export function affichezError(grid) {
    grid.innerHTML = ""
    grid.innerHTML = `    <li id="inventory-error" role="alert" class="col-span-full flex flex-col items-center gap-2 rounded border border-dashed border-danger bg-danger-bg px-4 py-8 text-center">
  <i class="ti ti-cloud-off text-[2rem] text-danger" aria-hidden="true"></i>
  <h3 class="font-serif text-xl text-danger-dark">Impossible de charger l'inventaire</h3>
  <!-- error-text -->
  <p id="inventory-error-text" class="max-w-[40ch] text-sm text-ink-soft">Le serveur ne répond pas. Vérifiez votre connexion puis réessayez.</p>
  <!-- retry -->
  <button type="button" id="btn-retry" class="btn btn-danger mt-2">
    <i class="ti ti-refresh" aria-hidden="true"></i> Réessayer
  </button>
</li> `
}
///////==============
/////    show meteo
//////===============
export function showMeteo(data, temp, wind, rain) {
    temp.textContent = data.temperature
    wind.textContent = data.wind
    rain.textContent = data.precipitation
    
}
//////===============
///   show  conseil 
//////===============
export function showConsiel(objet, dom, weatherStatus) {
   
    if (objet.precipitation > 0) {
        weatherStatus.dataset.weather = "rain"
        dom.textContent = "Pluie prévue : suspendre l'arrosage extérieur ."
    } else if (objet.temperature >= 30) {
        weatherStatus.dataset.weather = "heat"
        dom.textContent = "	Forte chaleur : arroser tôt le matin ou le soir ."
    } else if (objet.temperature <= 5) {
        weatherStatus.dataset.weather = "cold"
        dom.textContent = "Risque de gel : rentrer ou protéger les plantes sensibles"
    } else if (objet.wind >= 40) {
        weatherStatus.dataset.weather = "wind"
        dom.textContent = "Vent fort : abriter les jeunes plants et les pots légers."
    } else {
        weatherStatus.dataset.weather = "normal"
        dom.textContent = "Conditions favorables : arrosage habituel."
    }
    
}

/////===============
////   show Kpis
////================
export async function showKpis(data, kpiReferences, kpiQuantity, kpiValue) {
    kpiReferences.textContent = await data.plant
    kpiQuantity.textContent = await data.qnt
    kpiValue.textContent = await data.valueDS
    
}
