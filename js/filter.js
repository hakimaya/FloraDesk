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
        if(categoryv === "")
        {
            afficherplant(plants);
            deleteplant(plants);
            buttonmodifier(plants);
        }
        else
        {
            results = plants.filter(plant => plant.category === categoryv)
            afficherplant(results);
            deleteplant(plants);
            buttonmodifier(plants);
        }

    })

}
export function sortplants(plants)
{
    const sort = document.getElementById("sort");

    sort.addEventListener("change", function()
    {
        let sortv = sort.value;
        let results = [...plants];

        if(sortv === "name-asc")
        {
            results.sort((a, b) => a.name.localeCompare(b.name));
        }
        else if(sortv === "name-desc")
        {
            results.sort((a, b) => b.name.localeCompare(a.name));
        }
        else if(sortv === "price-asc")
        {
            results.sort((a, b) => a.price - b.price);
        }
        else if(sortv === "price-desc")
        {
            results.sort((a, b) => b.price - a.price);
        }
        else if(sortv === "quantity-asc")
        {
            results.sort((a, b) => a.quantity - b.quantity);
        }
        else if(sortv === "quantity-desc")
        {
            results.sort((a, b) => b.quantity - a.quantity);
        }

        afficherplant(results);
        deleteplant(plants);
        buttonmodifier(plants);
    })
}