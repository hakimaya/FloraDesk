export async function fetchdata(data){
    try{
        const dataplants = await fetch(data);
        if(!dataplants.ok){throw new Error()}
        const plants = await dataplants.json();
        return plants.plants;
    }
    catch(error){
        console.error(error.message);
    }
}