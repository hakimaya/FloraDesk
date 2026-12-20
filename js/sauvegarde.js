export function saveplants(plants)
{
    localStorage.setItem("plants",JSON.stringify(plants));
}
export function load()
{

    let saved = localStorage.getItem("plants")
    if(saved)
    {
        
        return  JSON.parse(saved);
    }
    else
        return null
}