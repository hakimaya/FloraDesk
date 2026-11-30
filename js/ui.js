const buttonajouter = document.getElementById("add-plant");
const dialog = document.getElementById("plant-dialog");
const buttonannuler = document.getElementById("cancel-form");
const forminput = document.getElementById("plant-form");

export function afficherplant(plants){
    const plantsgrid = document.getElementById("plant-grid");
    const emptystate = document.getElementById("empty-state");
    let content = "";
    for(let plant of plants)
    {
        if(plant.quantity <= 5)
        {
            content += `<article class="plant-card">
                    <img src="${plant.image}" alt="${plant.name}">

                    <div class="plant-content">
                        <span class="category">${plant.category}</span>
                        <h3>${plant.name}</h3>
                        <p>${plant.scientificName}</p>
                        <p>${plant.exposition}</p>

                        <div class="plant-details">
                            <strong>${plant.price} DH</strong>
                            <span>Stock : ${plant.quantity}</span>
                            <span class="critical-stock">Stock critique</span>
                        </div>

                        <div class="actions">
                            <button type="button" class="edit-btn" data-id="${plant.id}">Modifier</button>
                            <button type="button" class="delete-btn" data-id="${plant.id}">Supprimer</button>
                        </div>
                    </div>
                </article>`;    

        }
        else{
            content += `<article class="plant-card">
                    <img src="${plant.image}" alt="${plant.name}">

                    <div class="plant-content">
                        <span class="category">${plant.category}</span>
                        <h3>${plant.name}</h3>
                        <p>${plant.scientificName}</p>
                        <p>${plant.exposition}</p>

                        <div class="plant-details">
                            <strong>${plant.price} DH</strong>
                            <span>Stock : ${plant.quantity}</span>
                        </div>

                        <div class="actions">
                            <button type="button" class="edit-btn" data-id="${plant.id}">Modifier</button>
                            <button type="button" class="delete-btn" data-id="${plant.id}">Supprimer</button>
                        </div>
                    </div>
                </article>`;   
        }
    }
    plantsgrid.innerHTML = content;
    if(plants.length === 0){emptystate.hidden = false;}
    else{emptystate.hidden = true;}
}
export function dashboarddata(plants){
    const totalreferences = document.getElementById("total-references");
    const totalquantity = document.getElementById("total-quantity");
    const totalvalue = document.getElementById("total-value");
    
    totalreferences.textContent = plants.length;
    let totalq = 0;
    let totalv = 0;
    for(let plant of plants)
    {
        totalq += plant.quantity;
        totalv += (plant.quantity * plant.price);
    }
    totalquantity.textContent = totalq;
    totalvalue.textContent = totalv;
}

export function ajoutezplante(plants)
{
    
    const buttonajouter = document.getElementById("add-plant");
    const dialog = document.getElementById("plant-dialog");
    const buttonannuler = document.getElementById("cancel-form");
    const forminput = document.getElementById("plant-form");
    
    buttonajouter.addEventListener("click", function(){
        dialog.showModal();
        
    })
    forminput.addEventListener("submit",function(event){
            event.preventDefault()
            let newplant = {};
            newplant.name = document.getElementById("plant-name").value;
            newplant.category = document.getElementById("plant-category").value;
            newplant.exposition = document.getElementById("plant-exposition").value;
            newplant.quantity = Number(document.getElementById("plant-quantity").value);
            newplant.price = Number(document.getElementById("plant-price").value);
            newplant.image = document.getElementById("plant-image").value;
            newplant.id = crypto.randomUUID();
            console.log(newplant);
            plants.push(newplant);
            afficherplant(plants);
            dashboarddata(plants);
            forminput.reset();
            dialog.close();
        })
    buttonannuler.addEventListener("click",function(){
        dialog.close();
    })
    
}
export function buttonmodifier()
{
    const editbuttons = document.querySelectorAll(".edit-btn");
    for(let button of editbuttons)
    {
        button.addEventListener("click",function(event){
        const id = event.target.dataset.id;
        console.log(id);
        dialog.showModal();
    })
    }
    
}