import {fetchPlants} from './data.js';
import {load,savePlants} from './sauvegarde.js';
import {filterPlants} from './filter.js';
import {fields,readForm,validatePlant,setFormErrors} from './validation.js';
import {setupOptions,renderStats,renderInventory,$,toast} from './ui.js';
import {exportCSV} from './export.js';
import {setupWeather} from './weather.js';
import {setIcons} from './icons.js';

let plants=[];
let view='grid';
let page=1;
let editedId=null,deleteId=null;
let ready=false;
const controls=['search','category-filter','stock-filter','sort'];
const pageSize=()=>view==='grid'?9:8;
const matches=()=>filterPlants(plants,{search:$('search').value,category:$('category-filter').value,stock:$('stock-filter').value,sort:$('sort').value});

function render(resetPage=false){
  if(!ready)return;
  if(resetPage)page=1;
  const filtered=matches();
  const size=pageSize();
  page=Math.max(1,Math.min(page,Math.ceil(filtered.length/size)));
  renderStats(plants);
  $('table-view').setAttribute('aria-pressed',String(view==='table'));
  $('grid-view').setAttribute('aria-pressed',String(view==='grid'));
  renderInventory(filtered.slice((page-1)*size,page*size),{view,page,pageSize:size,total:filtered.length});
}
function resetFilters(){controls.forEach(id=>{$(id).value='';});$('sort').value='name-asc';render(true);}
function setReady(value){
  ready=value;
  ['add-plant','show-critical','export-csv',...controls,'table-view','grid-view'].forEach(id=>{$(id).disabled=!value;});
}
async function initInventory(){
  setReady(false);
  $('inventory-loader').hidden=false;
  $('inventory-error').hidden=true;
  $('plant-grid').replaceChildren();
  $('empty-state').hidden=true;
  $('pagination').hidden=true;
  try{
    let saved=null;
    try{saved=load();}catch{toast('Sauvegarde locale indisponible. Chargement du catalogue initial.');}
    plants=saved??await fetchPlants();
    setReady(true);
    render(true);
  }catch(error){
    $('inventory-error-message').textContent=error.message||'Impossible de charger l’inventaire.';
    $('inventory-error').hidden=false;
    $('inventory-status').textContent='Inventaire indisponible';
  }finally{$('inventory-loader').hidden=true;}
}

function openForm(plant=null){
  if(!ready)return;
  editedId=plant?.id??null;
  $('plant-form').reset();
  $('form-error').textContent='';
  setFormErrors();
  $('form-title').textContent=plant?'Modifier la plante':'Ajouter une plante';
  if(plant)fields.forEach(field=>{$('plant-'+field).value=plant[field]??'';});
  $('plant-dialog').showModal();
}
function commit(next){
  savePlants(next); // Apply changes only after a successful save.
  plants=next;
  render();
}
function showError(id){$(id).textContent='Impossible d’enregistrer sur cet appareil. Vérifiez le stockage du navigateur.';}

setupOptions();
setIcons();
$('today-date').textContent=new Intl.DateTimeFormat('fr-MA',{day:'numeric',month:'long',year:'numeric'}).format(new Date());
document.querySelectorAll('.nav-link').forEach(link=>{
  link.setAttribute('aria-label',link.textContent.trim());
  link.addEventListener('click',()=>{
    document.querySelectorAll('.nav-link').forEach(l=>l.classList.toggle('active',l===link));
    document.querySelectorAll('.nav-link').forEach(l=>l.removeAttribute('aria-current'));
    link.setAttribute('aria-current','location');
  });
});
controls.forEach(id=>$(id).addEventListener(id==='search'?'input':'change',()=>render(true)));
$('reset-filters').addEventListener('click',resetFilters);
$('show-critical').addEventListener('click',()=>{
  resetFilters();$('stock-filter').value='critical';render(true);$('inventory').scrollIntoView({block:'start'});
});
$('grid-view').addEventListener('click',()=>{view='grid';render(true);});
$('table-view').addEventListener('click',()=>{view='table';render(true);});
$('prev-page').addEventListener('click',()=>{page--;render();});
$('next-page').addEventListener('click',()=>{page++;render();});
$('retry-data').addEventListener('click',initInventory);
$('add-plant').addEventListener('click',()=>openForm());
for(const id of ['cancel-form','close-form'])$(id).addEventListener('click',()=>$('plant-dialog').close());
$('plant-form').addEventListener('input',e=>{
  if(e.target.getAttribute('aria-invalid')==='true'){
    const f=e.target.id.replace('plant-','');
    const error=validatePlant(readForm())[f];
    $(f+'-error').textContent=error||'';
    e.target.setAttribute('aria-invalid',String(Boolean(error)));
  }
});
$('plant-form').addEventListener('submit',e=>{
  e.preventDefault();
  const values=readForm(),errors=validatePlant(values);
  setFormErrors(errors);
  if(Object.keys(errors).length){$('plant-'+Object.keys(errors)[0]).focus();return;}
  const old=plants.find(p=>p.id===editedId);
  const record={...old,...values,id:old?.id??crypto.randomUUID(),quantity:Number(values.quantity),price:Number(values.price)};
  const next=old?plants.map(p=>p.id===old.id?record:p):[record,...plants];
  try{
    if(!old){resetFilters();$('sort').value='';page=1;}
    commit(next);
    $('plant-dialog').close();
    toast(old?'Plante modifiée.':'Plante ajoutée à l’inventaire.');
  }catch{showError('form-error');}
});
$('plant-grid').addEventListener('click',e=>{
  const button=e.target.closest('[data-action]');
  if(!button)return;
  const plant=plants.find(p=>p.id===button.dataset.id);
  if(!plant)return;
  if(button.dataset.action==='edit')openForm(plant);
  else{
    deleteId=plant.id;
    $('delete-description').textContent='« '+plant.name+' » sera retirée de l’inventaire. Cette action est définitive.';
    $('delete-error').textContent='';
    $('delete-dialog').showModal();
  }
});
$('cancel-delete').addEventListener('click',()=>$('delete-dialog').close());
$('confirm-delete').addEventListener('click',()=>{
  try{
    commit(plants.filter(p=>p.id!==deleteId));
    $('delete-dialog').close();toast('Plante supprimée.');
  }catch{showError('delete-error');}
});
$('export-csv').addEventListener('click',()=>{if(ready){exportCSV(plants);toast('Inventaire complet exporté en CSV.');}});
setupWeather();
initInventory();
