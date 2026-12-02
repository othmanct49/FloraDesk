
export function RegixCheck(type, input) {
    if (type === "name") {
        const regixName = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/
        const checkName = regixName.test(input.trim())
        if (checkName) {
            return true
        }
        return false
    }
    if (type === "scientificName") {
        const regixScName = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ×.' -]{1,59}$/
        const checkScName = regixScName.test(input.trim())
        if (!input) {
            return true
        }
        if (checkScName) {
            return true
        }
        return false
    }
    if (type === "quantity") {
        const regixQNT = /^\d+$/
        const checkQNT = regixQNT.test(input.trim())
        if (checkQNT) {
            return true
        }
        return false
    }
    if (type === "price") {
        const regixPrix = /^\d+([.,]\d{1,2})?$/
        const checkPrix = regixPrix.test(input.trim())
        if (checkPrix) {
            return true
        }
        return false
    }
    if (type === "image") {
        if (!input) {
            return true
        }
        const regixUrl = /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i
        const checkUrl = regixUrl.test(input.trim())
        if (checkUrl) {
            return true
        }
        return false
    }
    if (type === "category") {
        if (input) {
            return true
        }
        return false
    }
    if (type === "exposition") {
        if (input ) {
            return true
        }
        return false
    }
    if (type === "watering") {
        if (input) {
            return true
        }
        return false
    }


}
