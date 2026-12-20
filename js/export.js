// Quote commas, quotes and line breaks; neutralize spreadsheet formula prefixes.
export function csvCell(value) {
  let str=String(value??'');
  if (/^[\s]*[=+\-@]/.test(str)) str="'"+str;
  return '"'+str.replaceAll('"','""')+'"';
}
export function makeCSV(plants) {
  const rows=[['Nom','Nom scientifique','Catégorie','Exposition','Prix (DH)','Quantité'],
    ...plants.map(p=>[p.name,p.scientificName,p.category,p.exposition,p.price,p.quantity])];
  return '\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n');
}
export function exportCSV(plants) {
  const url=URL.createObjectURL(new Blob([makeCSV(plants)],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='floradesk-inventaire.csv';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
