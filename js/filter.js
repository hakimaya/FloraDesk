import { afficherplant, buttonmodifier, deleteplant } from "./ui.js";

export function filtrerplants(plants)
{
    const searchinput = document.getElementById("search");
    const sort = document.getElementById("sort");
    const category = document.getElementById("category-filter");
    function appliquerfiltrer()
    {
        let valuesearch = searchinput.value.trim();
        let valuesort = sort.value.trim();
        let valuecategory = category.value.trim();
        let result = [...plants];
        
        result = result.filter(r => r.name.toLowerCase().includes(valuesearch.toLowerCase()) || (r.scientificName || "").toLowerCase().includes(valuesearch.toLowerCase()))

        if(valuecategory !== "")
        {
            result = result.filter(r => r.category === valuecategory)
        }

        if(valuesort === "name-asc")
        {
            result.sort((a, b) => a.name.localeCompare(b.name));
        }
        else if(valuesort === "name-desc")
        {
            result.sort((a, b) => b.name.localeCompare(a.name));
        }
        else if(valuesort  === "price-asc")
        {
            result.sort((a, b) => a.price - b.price);
        }
        else if(valuesort  === "price-desc")
        {
            result.sort((a, b) => b.price - a.price);
        }
        else if(valuesort  === "quantity-asc")
        {
            result.sort((a, b) => a.quantity - b.quantity);
        }
        else if(valuesort  === "quantity-desc")
        {
            result.sort((a, b) => b.quantity - a.quantity);
        }
        afficherplant(result);
        deleteplant(plants);
        buttonmodifier(plants);
    }

    searchinput.addEventListener("input",appliquerfiltrer);
    sort.addEventListener("change",appliquerfiltrer);
    category.addEventListener("change",appliquerfiltrer);
}