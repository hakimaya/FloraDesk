import {$} from './ui.js';

export function careTip(temperature,wind,precipitation){
  if(temperature<=2) return 'Risque de gel : protégez les plantes fragiles.';
  if(temperature>=35) return 'Forte chaleur : surveillez l’hydratation des plantes.';
  if(wind>=40) return 'Vent fort : mettez les plantes fragiles à l’abri.';
  if(precipitation>0) return 'Pluie : vérifiez le sol avant d’arroser à l’extérieur.';
  return 'Conditions modérées : adaptez l’arrosage à l’humidité du sol.';
}
let controller=null;
async function getJSON(url,signal){
  const response=await fetch(url,{signal});
  if(!response.ok)throw new Error('Service météo indisponible.');
  return response.json();
}

export async function loadWeather(city){
  city=city.trim();
  if(!city)return;
  if(controller)controller.abort();
  const request=new AbortController();
  controller=request;
  const timeout=setTimeout(()=>request.abort('timeout'),12000);
  $('weather-city').textContent=city;
  $('temperature').textContent='— °C';
  $('weather-condition').textContent='Recherche en cours';
  $('care-tip').textContent='En attente de données météo.';
  $('weather-error').textContent='';
  $('weather-loader').hidden=false;
  try{
    const places=await getJSON('https://geocoding-api.open-meteo.com/v1/search?'+new URLSearchParams({name:city,count:'1',language:'fr',countryCode:'MA'}),request.signal);
    const place=places.results?.[0];
    if(!place)throw new Error('Ville introuvable au Maroc.');
    const forecast=await getJSON('https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({latitude:String(place.latitude),longitude:String(place.longitude),current:'temperature_2m,wind_speed_10m,precipitation'}),request.signal);
    const data=forecast.current;
    if(!data || ![data.temperature_2m,data.wind_speed_10m,data.precipitation].every(Number.isFinite))throw new Error('Données météo incomplètes.');
    if(controller!==request)return;
    $('weather-city').textContent=place.name;
    $('temperature').textContent=data.temperature_2m.toLocaleString('fr-MA')+' °C';
    $('weather-condition').textContent='Vent : '+data.wind_speed_10m.toLocaleString('fr-MA')+' km/h\nPluie : '+data.precipitation.toLocaleString('fr-MA')+' mm';
    $('care-tip').textContent=careTip(data.temperature_2m,data.wind_speed_10m,data.precipitation);
    try{localStorage.setItem('city',place.name);}catch{}
  }catch(error){
    if(controller!==request)return;
    $('weather-condition').textContent='Météo indisponible';
    $('weather-error').textContent=request.signal.aborted?'La requête a expiré. Réessayez.':error instanceof TypeError?'Connexion météo impossible. Vérifiez votre connexion.':error.message||'Connexion impossible.';
    $('care-tip').textContent='Aucun conseil météo disponible pour le moment.';
  }finally{
    clearTimeout(timeout);
    if(controller===request){$('weather-loader').hidden=true;controller=null;}
  }
}

export function setupWeather(){
  let city='Safi';
  try{city=localStorage.getItem('city')||city;}catch{}
  $('city').value=city;
  $('weather-form').addEventListener('submit',e=>{e.preventDefault();loadWeather($('city').value);});
  loadWeather(city);
}
