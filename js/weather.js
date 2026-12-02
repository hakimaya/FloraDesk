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
        return results.current;
    }
    catch(error)
    {
        throw error;
    }
}
export async function loadweather(city) {
    const citydata = await getweather(city);
    const latitude = citydata.latitude;
    const longitude = citydata.longitude;
    const weatherdata = await getforecast(longitude,latitude);
    console.log(weatherdata);
    const temperature = document.getElementById("temperature");
    temperature.textContent = weatherdata.temperature_2m + " °C"
    const weathercondition = document.getElementById("weather-condition");
    weathercondition.textContent = "Vent : " + weatherdata.wind_speed_10m + " Km/h | Précipitations : " + weatherdata.precipitation + "mm";
    const weathercity = document.getElementById("weather-city");
    weathercity.textContent = citydata.name;

}