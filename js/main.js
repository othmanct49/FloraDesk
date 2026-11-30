import { affichez } from "./ui.js";
import { getPlanet } from "./api.js"; 
const grid = document.querySelector('#plant-grid')
let planet = await getPlanet("plants")
affichez(planet , grid)