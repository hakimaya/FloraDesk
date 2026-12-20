import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getStats,isInventory} from '../js/data.js';
import {filterPlants} from '../js/filter.js';
import {validatePlant} from '../js/validation.js';
import {makeCSV} from '../js/export.js';
const plants=JSON.parse(readFileSync(new URL('../data/plants.json',import.meta.url))).plants;
test('original catalogue remains valid and KPIs are accurate',()=>{
  assert.equal(isInventory(plants),true);
  assert.equal(plants.length,120);
  const {references,quantity,value,critical,byCategory}=getStats(plants);
  assert.deepEqual([references,quantity,value,critical],[120,3385,438979,30]);
  assert.equal(byCategory.reduce((sum,i)=>sum+i.quantity,0),quantity);
});
test('filters combine, search ignores accents and sort does not mutate',()=>{
  const items=filterPlants(plants,{search:'menthe',category:'Aromatique',sort:'price-desc'});
  assert.equal(items.length,2);
  assert.ok(items[0].price>=items[1].price);
  assert.equal(plants[0].id,'plt-001');
  assert.equal(filterPlants(plants,{stock:'critical'}).length,30);
});
test('input validation accepts accented names and rejects invalid prices and unsafe URLs',()=>{
 const valid={name:'Échinacée',scientificName:'Echinacea purpurea',category:'Aromatique',exposition:'Plein soleil',quantity:'0',price:'12.50',image:''};
 assert.deepEqual(validatePlant(valid),{});
 const invalid=validatePlant({...valid,quantity:'1.5',price:'0',image:'javascript:alert(1)'});
 assert.ok(invalid.quantity && invalid.price && invalid.image);
});
test('CSV quotes embedded delimiters and protects formula-like cells',()=>{
 const csv=makeCSV([{name:'=2+2',scientificName:'a, "b"',category:'Aromatique',exposition:'Ombre',price:2,quantity:3}]);
 assert.ok(csv.includes('"\'=2+2"'));assert.ok(csv.includes('"a, ""b"""'));
});
