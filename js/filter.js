import { stockIsCritical } from './data.js';

const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();

export function filterPlants(plants,{ search='', category='', stock='', sort='' }={}) {
  const query=normalize(search);
  const result=plants.filter(p=>
    (!query || normalize(p.name).includes(query) || normalize(p.scientificName).includes(query)) &&
    (!category || p.category===category) &&
    (!stock || (stock==='critical' ? stockIsCritical(p) : !stockIsCritical(p)))
  );
  const comparators={
    'name-asc':(a,b)=>a.name.localeCompare(b.name,'fr'),
    'name-desc':(a,b)=>b.name.localeCompare(a.name,'fr'),
    'price-asc':(a,b)=>a.price-b.price,
    'price-desc':(a,b)=>b.price-a.price,
    'quantity-asc':(a,b)=>a.quantity-b.quantity,
    'quantity-desc':(a,b)=>b.quantity-a.quantity
  };
  if (comparators[sort]) result.sort(comparators[sort]);
  return result;
}
