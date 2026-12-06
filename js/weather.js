
const loader = document.getElementById("weather-loader");

export async function getweather(city)
{
    const api = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&countryCode=MA`;   
    try{
        const response = await fetch(api);
        if(!response.ok){throw new Error()}
        const results = await response.json();
        if(!results.results || results.results.length === 0)
        {
            throw new Error("Ville introuvable");
        }
        return results.results[0];
    }
    catch(error)
    {
        throw error;
    }
}
export async function getforecast(longitude,latitude){
    const api = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;
    try{
        const response = await fetch(api);
        if(!response.ok){throw new  Error("Service météo indisponible")}
        const results = await response.json();
        console.log(results);
        return results.current;
    }
    catch(error)
    {
        throw error;
    }
}
export async function loadweather(city) {

    
    const weathererror = document.getElementById("weather-error");
    weathererror.textContent = "";
    try{

        loader.hidden = false;
        const citydata = await getweather(city);
        const latitude = citydata.latitude;
        const longitude = citydata.longitude;
        const weatherdata = await getforecast(longitude,latitude);
        conseil(weatherdata.temperature_2m,weatherdata.wind_speed_10m,weatherdata.precipitation);
        console.log(citydata);
        console.log(weatherdata);
        const temperature = document.getElementById("temperature");
        temperature.textContent = weatherdata.temperature_2m + " °C"
        const weathercondition = document.getElementById("weather-condition");
        weathercondition.textContent = "Vent : " + weatherdata.wind_speed_10m + " Km/h | Précipitations : " + weatherdata.precipitation + "mm";
        const weathercity = document.getElementById("weather-city");
        weathercity.textContent = citydata.name;
        localStorage.setItem("city", citydata.name);
    }
    catch(error)
    {
        
        weathererror.textContent = error.message;
    }
    finally{
        loader.hidden = true;
    }

}



export function conseil(temperature,wind,precipitation)
{
    const tips = document.getElementById("care-tip");
    if(temperature <= 2)
    {
        tips.textContent = "Risque de gel : protéger les plantes fragiles.";
    }
    else if(temperature >= 35)
    {
        tips.textContent = "Forte chaleur : surveiller l'hydratation des plantes.";
    }
    else if(wind >= 40)
    {
        tips.textContent = "Vent fort : mettre les plantes fragiles à l'abri.";
    }
    else if(precipitation > 0)
    {
        tips.textContent = "Risque de pluie : réduire l'arrosage extérieur.";
    }
    else
        tips.textContent = "Conditions normales : maintenir l'arrosage habituel.";
}

export function searchcity()
{
    const weatherform = document.getElementById("weather-form");
    const cityname = document.getElementById("city");
    let city = "";
    weatherform.addEventListener("submit",function(event){
        event.preventDefault();
        city = cityname.value.trim();
        loadweather(city)
    })
}