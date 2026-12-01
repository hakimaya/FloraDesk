export function validation()
{
    const categories = [
    "Aromatique",
    "Plante d'intérieur",
    "Arbre fruitier",
    "Succulente",
    "Plante ornementale"
    ];

    const expositions = [
    "Plein soleil",
    "Mi-ombre",
    "Ombre",
    "Lumière indirecte"
    ];
    const plantform = document.getElementById("plant-dialog");
    const regexn = /^[A-Za-z ]+$/;
    const regexquantity = /^[0-9]+$/;
    const regexprice = /^[0-9]+(\.[0-9]+)?$/;
    const regeximage = /^https?:\/\/[^\s]+$/;
    
    let name = document.getElementById("plant-name").value.trim();
    let category = document.getElementById("plant-category").value.trim();
    let exposition = document.getElementById("plant-exposition").value.trim();
    let quantity = document.getElementById("plant-quantity").value.trim();
    let price = document.getElementById("plant-price").value.trim();
    let image = document.getElementById("plant-image").value.trim() ;


    if(regexn.test(name) === false || !categories.includes(category) || !expositions.includes(exposition))
    {
        return false;
    }
    if(regexquantity.test(quantity) === false || Number(quantity) < 0)
    {
        return false;
    }
    if(Number(price) <= 0 || regexprice.test(price) === false)
    {
        return false;
    }
    if(regeximage.test(image) === false && image !== "")
    {
        return false;
    }
    return true;
}