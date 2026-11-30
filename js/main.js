import { fetchdata } from "./data.js";
import { afficherplant, ajoutezplante, buttonmodifier, dashboarddata } from "./ui.js";
const data = "./data/plants.json";
const plants = await fetchdata(data);
afficherplant(plants);
dashboarddata(plants);
ajoutezplante(plants);
buttonmodifier(plants);