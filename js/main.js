import { fetchdata } from "./data.js";
import { afficherplant, ajoutezplante, buttonmodifier, dashboarddata, deleteplant } from "./ui.js";
import { realvalidation } from "./validation.js";
import { conseil, loadweather, getweather,getforecast} from "./weather.js";
const data = "./data/plants.json";
const plants = await fetchdata(data);
 const citydata = await getweather("Safi");
const latitude = citydata.latitude;
const longitude = citydata.longitude;
const weatherdata = await getforecast(longitude,latitude);
afficherplant(plants);
dashboarddata(plants);
ajoutezplante(plants);
buttonmodifier(plants);
deleteplant(plants);
realvalidation();
loadweather("Safi");
conseil(weatherdata.temperature_2m,weatherdata.wind_speed_10m,weatherdata.precipitation)
