import { afficherplant, buttonmodifier, deleteplant } from "./ui.js";

export function searchplants(plants)
{
    const searchinput = document.getElementById("search");
    searchinput.addEventListener("input",function(){
        let result = [];
        let search = searchinput.value.trim();
        result = plants.filter(plant => plant.name.toLowerCase().includes(search.toLowerCase()) || (plant.scientificName || "").toLowerCase().includes(search.toLowerCase()))
        afficherplant(result);
        deleteplant(plants);
        buttonmodifier(plants);
    })
}

export function filtercatergorie(plants)
{
    const category = document.getElementById("category-filter");
    let results = [];
    category.addEventListener("change",function()
    {
        let categoryv = category.value;
        results = plants.filter(plant => plant.category === categoryv)
        afficherplant(results);
        deleteplant(plants);
        buttonmodifier(plants);
    })

}