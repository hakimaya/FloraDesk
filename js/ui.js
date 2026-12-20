import {getStats,stockIsCritical,categories,expositions} from './data.js';
import {validWebUrl} from './validation.js';
import {localImages,speciesImages} from './images.js';
import {setIcons} from './icons.js';

export const $ = id => document.getElementById(id);
export const number = new Intl.NumberFormat('fr-MA');
export const money = value => new Intl.NumberFormat('fr-MA',{maximumFractionDigits:2}).format(value)+' DH';

const node=(tag,className,text)=>{
  const e=document.createElement(tag);
  if(className)e.className=className;
  if(text!==undefined)e.textContent=text;
  return e;
};
function icon(name){const e=node('span','ico');e.dataset.icon=name;return e;}

export function setupOptions(){
  for (const category of categories) {
    $('category-filter').add(new Option(category,category));
    $('plant-category').add(new Option(category,category));
  }
  for (const exposition of expositions) $('plant-exposition').add(new Option(exposition,exposition));
}
export function renderStats(plants){
  const stats=getStats(plants);
  $('total-references').textContent=number.format(stats.references);
  $('total-quantity').textContent=number.format(stats.quantity);
  $('total-value').textContent=money(stats.value);
  $('total-critical').textContent=number.format(stats.critical);
  const max=Math.max(1,...stats.byCategory.map(x=>x.quantity));
  const colors=['#6c7952','#89946b','#aa9c71','#a8a87c','#b27b52'];
  const rows=stats.byCategory.map((item,i)=>{
    const row=node('div','category-row');
    const track=node('div','bar-track');
    const bar=node('div','bar-fill');
    bar.style.width=(item.quantity/max*100)+'%';
    bar.style.setProperty('--bar-color',colors[i]);
    track.setAttribute('aria-hidden','true');
    track.append(bar);
    row.append(node('span','',item.category),track,node('strong','',number.format(item.quantity)));
    return row;
  });
  $('category-chart').replaceChildren(...rows);
}
function plantPhoto(plant){
  const frame=node('div','plant-photo');
  frame.append(icon('plant'));
  let src=Object.hasOwn(localImages,plant.image)?localImages[plant.image]:(validWebUrl(plant.image)?plant.image:'');
  // Known sample species get a more relevant photo; edited URLs retain priority.
  if(Object.hasOwn(localImages,plant.image)){
    const scientific=(plant.scientificName||'').toLowerCase();
    if(Object.hasOwn(speciesImages,scientific)) src=speciesImages[scientific];
    else if(scientific.startsWith('mentha')) src='assets/plants/mint.jpg';
    else if(scientific.startsWith('ocimum')) src='assets/plants/basil.jpg';
    else if(scientific.startsWith('malus')) src='assets/plants/apple-tree.jpg';
    else if(scientific.startsWith('citrus limon')) src='assets/plants/lemon-tree.jpg';
    frame.title='Photographie illustrative du catalogue';
  }
  if(src){
    const img=node('img');
    img.alt=''; // A supplied illustration; name is available as adjacent text.
    img.loading='lazy';
    img.decoding='async';
    img.addEventListener('error',()=>img.remove(),{once:true});
    img.src=src;
    frame.append(img);
  }
  return frame;
}
function stockTag(plant){
  return node('span','stock-tag'+(plant.quantity===0?' zero':stockIsCritical(plant)?' critical':''),plant.quantity===0?'Rupture':stockIsCritical(plant)?'Critique':'Disponible');
}
function rowActions(plant){
  const actions=node('div','row-actions');
  for(const [action,label] of [['edit','Modifier'],['trash','Supprimer']]){
    const button=node('button','icon-button '+(action==='trash'?'delete-btn':'edit-btn'));
    button.type='button';
    button.dataset.action=action;
    button.dataset.id=plant.id;
    button.title=label+' '+plant.name;
    button.setAttribute('aria-label',button.title);
    button.append(icon(action));
    actions.append(button);
  }
  return actions;
}
function renderTable(plants){
  const wrap=node('div','table-wrap'),table=node('table'),head=node('thead'),header=node('tr'),body=node('tbody');
  for(const name of ['Plante','Catégorie','Exposition','Quantité','Prix unitaire','Statut','Actions']){
    const th=node('th','',name);th.scope='col';header.append(th);
  }
  head.append(header);
  for(const plant of plants){
    const row=node('tr');
    const identity=node('div','plant-identity'),names=node('div');
    names.append(node('strong','',plant.name),node('small','',plant.scientificName||'—'));
    identity.append(plantPhoto(plant),names);
    const cells=[identity,node('span','category-tag',plant.category),node('span','',plant.exposition),node('span','price',number.format(plant.quantity)),node('span','price',money(plant.price)),stockTag(plant),rowActions(plant)];
    cells.forEach(content=>{const td=node('td');td.append(content);row.append(td);});body.append(row);
  }
  table.append(head,body);wrap.append(table);return wrap;
}
function renderCards(plants){
  const grid=node('div','cards-grid');
  for(const plant of plants){
    const card=node('article','plant-card'),body=node('div','card-body'),details=node('div','card-title'),footer=node('div','card-footer');
    const photo=plantPhoto(plant), photoLabel=node('div','photo-label');
    photoLabel.append(stockTag(plant));
    photo.append(photoLabel);
    details.append(node('h3','',plant.name),node('small','',plant.scientificName||'—'));
    const meta=node('div','card-meta');
    meta.append(node('span','category-tag',plant.category),node('span','',plant.exposition));
    const count=node('div','card-count');
    count.append(node('strong','price',money(plant.price)),node('small','',number.format(plant.quantity)+(plant.quantity===1?' unité':' unités')));
    footer.append(count,rowActions(plant));
    body.append(meta,details,footer);
    card.append(photo,body);grid.append(card);
  }
  return grid;
}
export function renderInventory(plants,{view,page,pageSize,total}){
  const results=$('plant-grid');
  results.replaceChildren();
  $('empty-state').hidden=total!==0;
  $('pagination').hidden=total===0;
  if(!total){$('inventory-status').textContent='0 plante trouvée';return;}
  const start=(page-1)*pageSize+1,end=start+plants.length-1,maxPage=Math.ceil(total/pageSize);
  $('inventory-status').textContent=number.format(total)+' '+(total===1?'plante trouvée':'plantes trouvées');
  results.append(view==='grid'?renderCards(plants):renderTable(plants));
  setIcons(results);
  $('page-info').textContent=start+'–'+end+' sur '+number.format(total);
  $('page-number').textContent=page+' / '+maxPage;
  $('prev-page').disabled=page<=1;
  $('next-page').disabled=page>=maxPage;
}
let timer;
export function toast(message){
  const element=$('toast'); clearTimeout(timer);
  element.textContent=message;element.hidden=false;
  timer=setTimeout(()=>{element.hidden=true;},3600);
}
