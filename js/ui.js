import { validation } from "./validation.js";
import { saveplants } from "./sauvegarde.js";
const buttonajouter = document.getElementById("add-plant");
const dialog = document.getElementById("plant-dialog");
const buttonannuler = document.getElementById("cancel-form");
const forminput = document.getElementById("plant-form");
let selectedplan = null;
const dialogsupprimer = document.getElementById("delete-dialog");
const dialogconfirmdelete = document.getElementById("confirm-delete");
const dialogannulerdelete = document.getElementById("cancel-delete");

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
                        <p>${plant.scientificName || ""}</p>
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
                        <p>${plant.scientificName || ""}</p>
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
    
   
    totalreferences.textContent = plants.filter(plant => plant.quantity >= 1).length;
   totalquantity.textContent = plants.reduce((acc,curr)=>
   {
    return acc + curr.quantity
   },0)

   totalvalue.textContent = plants.reduce((acc,curr)=>
    {
        return acc+(curr.quantity*curr.price);
    },0) + " DH"
    // let totalq = 0;
    // let totalv = 0;
    // for(let plant of plants)
    // {
    //     totalq += plant.quantity;
    //     totalv += (plant.quantity * plant.price);
    // }
    // totalquantity.textContent = totalq;
    // totalvalue.textContent = totalv;
}

export function ajoutezplante(plants)
{   
    buttonajouter.addEventListener("click", function(){
        selectedplan = null;
        forminput.reset();
        dialog.showModal();
        
    })
    forminput.addEventListener("submit",function(event){
            event.preventDefault()
            if(validation())
            {
                let newplant = {};
                newplant.name = document.getElementById("plant-name").value;
                newplant.category = document.getElementById("plant-category").value;
                newplant.exposition = document.getElementById("plant-exposition").value;
                newplant.quantity = Number(document.getElementById("plant-quantity").value);
                newplant.price = Number(document.getElementById("plant-price").value);
                newplant.image = document.getElementById("plant-image").value;
                newplant.id = crypto.randomUUID();
                console.log(newplant);
                if(selectedplan === null)
                {
                    plants.push(newplant);
                }
                else
                {
                        selectedplan.name = document.getElementById("plant-name").value;
                        selectedplan.category = document.getElementById("plant-category").value;
                        selectedplan.exposition = document.getElementById("plant-exposition").value;
                        selectedplan.quantity = Number(document.getElementById("plant-quantity").value);
                        selectedplan.price = Number(document.getElementById("plant-price").value);
                        selectedplan.image = document.getElementById("plant-image").value;
                }
                saveplants(plants);
                afficherplant(plants);
                dashboarddata(plants);
                buttonmodifier(plants);
                deleteplant(plants);
                forminput.reset();
                dialog.close();
            }
            else
            {
                return
            }
            
        })
    buttonannuler.addEventListener("click",function(){
        dialog.close();
    })
    
}
export function buttonmodifier(plants)
{
    const editbuttons = document.querySelectorAll(".edit-btn");
    for(let button of editbuttons)
    {
        button.addEventListener("click",function(event){
            const id = event.target.dataset.id;
            console.log(id);
            
            for(let plant of plants)
            {
                if(plant.id === id)
                {
                    selectedplan = plant;
                    dialog.showModal();
                    document.getElementById("plant-name").value = plant.name;
                    document.getElementById("plant-category").value = plant.category;
                    document.getElementById("plant-exposition").value = plant.exposition;
                    document.getElementById("plant-quantity").value = plant.quantity;
                    document.getElementById("plant-price").value = plant.price;
                    document.getElementById("plant-image").value = plant.image ;
                    break;
                }
            }
        })   
    }
}

export function deleteplant(plants)
{
    const buttonsdelete = document.querySelectorAll("#plant-grid .delete-btn");
    for(let button of buttonsdelete)
    {
        button.addEventListener("click",function(event)
        {
                dialogsupprimer.showModal(); 
                const id = event.target.dataset.id;
                dialogconfirmdelete.onclick = function()
                {
                    for(let plant of plants)
                    {
                        if(plant.id === id)
                        {
                            let i = plants.indexOf(plant);
                            plants.splice(i,1);
                            saveplants(plants);
                            console.log(plants.length);
                            afficherplant(plants);
                            dashboarddata(plants);
                            deleteplant(plants);
                            buttonmodifier(plants);
                            break;
                        }
                    }
                    dialogsupprimer.close();
                }
                dialogannulerdelete.onclick = function(){
                        dialogsupprimer.close();
                }
        })
    }
}