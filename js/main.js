import { fetchdata } from "./data.js";
import { afficherplant, ajoutezplante, buttonmodifier, dashboarddata, deleteplant } from "./ui.js";
import { realvalidation } from "./validation.js";
import { loadweather, searchcity} from "./weather.js";
import { filtrerplants } from "./filter.js";
import { load } from "./sauvegarde.js";
import { exportCSV } from "./export.js";




const data = "./data/plants.json";
const plants = load() ?? await fetchdata(data);
afficherplant(plants);
dashboarddata(plants);
ajoutezplante(plants);
buttonmodifier(plants);
deleteplant(plants);
realvalidation();
loadweather(localStorage.getItem("city") ?? "Safi");
searchcity();
filtrerplants(plants);
const exportbtn = document.getElementById("export-csv")
exportbtn.addEventListener("click", function(e)
{
    exportCSV(plants)
})  