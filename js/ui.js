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
                            <button type="button" class="edit-btn">Modifier</button>
                            <button type="button" class="delete-btn">Supprimer</button>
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
                            <button type="button" class="edit-btn">Modifier</button>
                            <button type="button" class="delete-btn">Supprimer</button>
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