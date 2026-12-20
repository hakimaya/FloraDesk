export async function fetchdata(data){
    const empty = document.getElementById("empty-state");
    try{
        const dataplants = await fetch(data);
        if(!dataplants.ok){throw new Error("Impossible de charger les données des plantes.");}
        const plants = await dataplants.json();
        return plants.plants;
    }
    catch(error){
        let arr = []
        console.error(error.message);
        empty.textContent = "Impossible de charger les plantes. Veuillez réessayer.";
        empty.hidden = false;
        return arr;
    }
}