import { categories, expositions } from './data.js';

export const fields=['name','scientificName','category','exposition','quantity','price','image'];
export function validWebUrl(value){
  try { const url=new URL(value); return ['http:','https:'].includes(url.protocol) && !url.username && !url.password; }
  catch {return false;}
}

export function validatePlant(data) {
  const errors={};
  const name=data.name.trim();
  if (!name || name.length>100 || !/^[\p{L}\p{M}][\p{L}\p{M}\p{N} .’'()\-]*$/u.test(name)) errors.name='Saisissez un nom valide (100 caractères maximum).';
  if (data.scientificName.length>150 || (data.scientificName && !/^[\p{L}\p{M}\p{N} .’'()×\-]+$/u.test(data.scientificName))) errors.scientificName='Saisissez un nom scientifique valide.';
  if (!categories.includes(data.category)) errors.category='Choisissez une catégorie.';
  if (!expositions.includes(data.exposition)) errors.exposition='Choisissez une exposition.';
  if (!/^\d+$/.test(data.quantity) || !Number.isSafeInteger(Number(data.quantity)) || Number(data.quantity)>1000000) errors.quantity='Entier compris entre 0 et 1 000 000.';
  if (!/^\d+(\.\d{1,2})?$/.test(data.price) || Number(data.price)<=0 || Number(data.price)>1000000) errors.price='Prix entre 0,01 et 1 000 000 DH (2 décimales maximum).';
  if (data.image && !validWebUrl(data.image)) errors.image='Utilisez une URL HTTP ou HTTPS valide.';
  return errors;
}

export function readForm() {
  return Object.fromEntries(fields.map(field=>[field,document.getElementById('plant-'+field).value.trim()]));
}
export function setFormErrors(errors={}) {
  fields.forEach(field=>{
    document.getElementById(field+'-error').textContent=errors[field] || '';
    document.getElementById('plant-'+field).setAttribute('aria-invalid',String(Boolean(errors[field])));
  });
}
