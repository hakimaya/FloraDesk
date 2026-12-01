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

    let valid = true;
    if(regexn.test(name) === false )
    {  
        nameerr.textContent = "	Veuillez saisir un nom valide."; 
        valid = false;
    }
    else
    {
        nameerr.textContent = "";
    }
    if(!categories.includes(category))
    {
        categoryerr.textContent = "	Veuillez sélectionner une catégorie valide.";
        valid = false;
    }
    else
    {
        categoryerr.textContent = "";
    }
    if(!expositions.includes(exposition))
    {
        expositionerr.textContent = "	Veuillez sélectionner une exposition valide.";
        valid = false;
    }
    else
    {
        expositionerr.textContent = "";
    }
    if(regexquantity.test(quantity) === false || Number(quantity) < 0)
    {
        quantityerr.textContent = "	La quantité doit être un entier positif ou nul.";
        valid = false;
    }
    else
    {
        quantityerr.textContent = "";
    }
    if(Number(price) <= 0 || regexprice.test(price) === false)
    {
        priceerr.textContent = "Le prix doit être strictement supérieur à 0.";
        valid = false;
    }
    else
    {
        priceerr.textContent = "";
    }
    if(regeximage.test(image) === false && image !== "")
    {
        imageerr.textContent="Veuillez saisir une URL valide (HTTP ou HTTPS).";
        valid = false;
    }
    else
    {
        imageerr.textContent = "";
    }
    return valid;
}
    const nameerr = document.getElementById("name-error");
    const categoryerr = document.getElementById("category-error");
    const expositionerr = document.getElementById("exposition-error");
    const quantityerr = document.getElementById("quantity-error");
    const priceerr = document.getElementById("price-error");
    const imageerr = document.getElementById("image-error");

    const plantform = document.getElementById("plant-dialog");
export function realvalidation()
{
    plantform.addEventListener("input", function()
    {
        validation();
    })
}
    