export function validation()
{
    const plantform = document.getElementById("plant-dialog");
    const regexn = /^[A-Za-z ]+$/;
    const regexquantity = /^[0-9]+$/;
    const regexprice = /^[0-9]+(\.[0-9]+)?$/;
    
    
    let name = document.getElementById("plant-name").value;
    let category = document.getElementById("plant-category").value;
    let exposition = document.getElementById("plant-exposition").value;
    let quantity = document.getElementById("plant-quantity").value;
    let price = document.getElementById("plant-price").value;
    let image = document.getElementById("plant-image").value ;


    if(regexn.test(name) === false || regexn.test(category) === false || regexn.test(exposition) === false)
    {
        return false;
    }
    if(regexquantity.test(quantity) === false || Number(quantity) <= 0)
    {
        return false;
    }
    if(Number(price) <= 0 || regexprice.test(price) === false)
    {
        return false;
    }

}