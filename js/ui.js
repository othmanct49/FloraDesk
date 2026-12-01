export function affichez(planet, dom) {
    dom.innerHTML = ''
    planet.forEach(element => {
        if (element.quantity === 0) {
            dom.insertAdjacentHTML('beforeend', ` <li>
  <!-- id -->
  <article data-id="${element.id}"
           class="is-sold-out group/card relative flex h-full flex-col rounded border border-line-strong bg-white p-3 transition hover:-translate-y-0.5 hover:border-ink-soft [&.is-sold-out]:border-dashed [&.is-sold-out]:border-ink-muted">

    <!-- quantity === 0 -->
    <p class="absolute top-6 -right-1.5 z-10 hidden rotate-8 border-2 border-ink bg-ink px-2 py-0.5 text-[0.6875rem] font-medium tracking-wider text-paper uppercase group-[.is-sold-out]/card:block">Épuisé</p>

    <!-- image -->
    <div class="aspect-[4/3] overflow-hidden border border-dashed border-line-strong bg-leaf-50">
      <img src="${element.image}"
           alt="${element.name}" loading="lazy"
           class="size-full object-cover group-[.is-sold-out]/card:opacity-50 group-[.is-sold-out]/card:grayscale">
    </div>

    <div class="flex-1 pt-3 group-[.is-sold-out]/card:opacity-70">
      <!-- category -->
      <p class="cat-label" data-category="${element.category}">${element.category} · ${element.id}</p>

      <!-- name -->
      <h3 class="font-serif text-xl leading-snug">${element.name}</h3>

      <!-- scientificName -->
      <p class="font-serif text-ink-soft italic">${element.scientificName}</p>
    </div>

    <div class="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2">
      <p class="flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-ink-soft tabular-nums">
        <!-- exposition -->
        <span><i class="ti ti-sun" aria-hidden="true"></i> ${element.exposition}</span>

        <!-- watering -->
        <span><i class="ti ti-droplet" aria-hidden="true"></i> ${element.watering}</span>

        <!-- quantity -->
        <span class="font-medium text-ink">${element.quantity} u.</span>

        <!-- price -->
        <span class="text-ink-muted line-through">${element.price} DH</span>
      </p>

      <div class="flex gap-1">
        <button type="button" class="btn-icon" data-action="edit" aria-label="Modifier ${element.name}">
          <i class="ti ti-edit" aria-hidden="true"></i>
        </button>
        <button type="button" class="btn-icon btn-icon-danger" data-action="delete" aria-label="Supprimer ${element.name}">
          <i class="ti ti-trash" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </article>
</li>`
                
            )
        } else if (element.quantity <= 5) {
            dom.insertAdjacentHTML('beforeend', ` <li>
  <!-- id -->
  <article data-id="${element.id}"
           class="is-critical group/card relative flex h-full flex-col rounded border border-line-strong bg-white p-3 transition hover:-translate-y-0.5 hover:border-ink-soft [&.is-critical]:border-danger">

    <!-- quantity <= 5 -->
    <p class="absolute top-6 -right-1.5 z-10 hidden rotate-8 border-2 border-danger bg-white px-2 py-0.5 text-[0.6875rem] font-medium tracking-wider text-danger uppercase group-[.is-critical]/card:block">Stock critique</p>

    <!-- image -->
    <div class="aspect-[4/3] overflow-hidden border border-dashed border-line-strong bg-leaf-50">
      <img src="${element.image}"
           alt="${element.name}" loading="lazy" class="size-full object-cover">
    </div>

    <div class="flex-1 pt-3">
      <!-- category -->
      <p class="cat-label" data-category="${element.category}">${element.category} · ${element.id}</p>

      <!-- name -->
      <h3 class="font-serif text-xl leading-snug">${element.name}</h3>

      <!-- scientificName -->
      <p class="font-serif text-ink-soft italic">${element.scientificName}</p>
    </div>

    <div class="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2">
      <p class="flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-ink-soft tabular-nums">
        <!-- exposition -->
        <span><i class="ti ti-sun" aria-hidden="true"></i> ${element.exposition}</span>

        <!-- watering -->
        <span><i class="ti ti-droplet" aria-hidden="true"></i> ${element.watering}</span>

        <!-- quantity -->
        <span class="group-[.is-critical]/card:font-medium group-[.is-critical]/card:text-danger">${element.quantity} u.</span>

        <!-- price -->
        <span class="font-medium text-ink">${element.price} DH</span>
      </p>

      <div class="flex gap-1">
        <button type="button" class="btn-icon" data-action="edit" aria-label="Modifier ${element.name}">
          <i class="ti ti-edit" aria-hidden="true"></i>
        </button>
        <button type="button" class="btn-icon btn-icon-danger" data-action="delete" aria-label="Supprimer ${element.name}">
          <i class="ti ti-trash" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </article>
</li>` )
        } else {
            dom.insertAdjacentHTML('beforeend', ` <li>
  <!-- id -->
  <article data-id="${element.id}"
           class="group/card relative flex h-full flex-col rounded border border-line-strong bg-white p-3 transition hover:-translate-y-0.5 hover:border-ink-soft [&.is-critical]:border-danger">
    <div class="aspect-[4/3] overflow-hidden border border-dashed border-line-strong bg-leaf-50">
      <img src="${element.image}"
           alt="${element.name}" loading="lazy" class="size-full object-cover">
    </div>

    <div class="flex-1 pt-3">
      <!-- category -->
      <p class="cat-label" data-category="${element.category}">${element.category} · ${element.id}</p>

      <!-- name -->
      <h3 class="font-serif text-xl leading-snug">${element.name}</h3>

      <!-- scientificName -->
      <p class="font-serif text-ink-soft italic">${element.scientificName}</p>
    </div>

    <div class="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2">
      <p class="flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-ink-soft tabular-nums">
        <!-- exposition -->
        <span><i class="ti ti-sun" aria-hidden="true"></i> ${element.exposition}</span>

        <!-- watering -->
        <span><i class="ti ti-droplet" aria-hidden="true"></i> ${element.watering}</span>

        <!-- quantity -->
        <span class="group-[.is-critical]/card:font-medium group-[.is-critical]/card:text-danger">${element.quantity} u.</span>

        <!-- price -->
        <span class="font-medium text-ink">${element.price} DH</span>
      </p>

      <div class="flex gap-1">
        <button type="button" class="btn-icon" data-action="edit" aria-label="Modifier ${element.name}">
          <i class="ti ti-edit" aria-hidden="true"></i>
        </button>
        <button type="button" class="btn-icon btn-icon-danger" data-action="delete" aria-label="Supprimer ${element.name}">
          <i class="ti ti-trash" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </article>
</li>`
    )}
    });
    
} 
export function loading(number, grid) {
    grid.textContent = ""
    for (let i = 0; i <= number; i++){
        grid.insertAdjacentHTML('beforeend',  `  <li class="sr-only" role="status">Chargement de l'inventaire…</li>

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
export function affichezError(grid){
    grid.innerHTML = ""
    grid.textContent =  `    <!-- inventory-error -->
        < div id = "inventory-error" role = "alert" hidden
    class="flex flex-col items-center gap-2 rounded border border-dashed border-danger bg-danger-bg px-4 py-8 text-center" >
        <i class="ti ti-cloud-off text-[2rem] text-danger" aria-hidden="true"></i>
        <h3 class="font-serif text-xl text-danger-dark">Impossible de charger l'inventaire</h3>

        <!--error - text-- >
        <p id="inventory-error-text" class="max-w-[40ch] text-sm text-ink-soft">
          Le serveur ne répond pas. Vérifiez votre connexion puis réessayez.
        </p>

        <!--retry -->
        <button type="button" id="btn-retry" class="btn btn-danger mt-2">
            <i class="ti ti-refresh" aria-hidden="true"></i> Réessayer
        </button>
      </div > `
}