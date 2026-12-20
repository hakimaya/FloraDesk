export const categories = ["Aromatique", "Plante d'intérieur", "Arbre fruitier", "Succulente", "Plante ornementale"];
export const expositions = ["Plein soleil", "Mi-ombre", "Ombre", "Lumière indirecte"];
export const stockIsCritical = plant => plant.quantity <= 5;

export function isInventory(value) {
  if (!Array.isArray(value)) return false;
  const ids = new Set();
  return value.every(p => {
    if (!p || typeof p.id !== 'string' || ids.has(p.id) || typeof p.name !== 'string' ||
        !categories.includes(p.category) || !expositions.includes(p.exposition) ||
        !Number.isSafeInteger(p.quantity) || p.quantity < 0 ||
        !Number.isFinite(p.price) || p.price <= 0 ||
        (p.scientificName != null && typeof p.scientificName !== 'string') ||
        (p.image != null && typeof p.image !== 'string')) return false;
    ids.add(p.id);
    return true;
  });
}

export async function fetchPlants() {
  const response = await fetch(new URL('../data/plants.json', import.meta.url));
  if (!response.ok) throw new Error('Impossible de charger le fichier des plantes.');
  const data = await response.json();
  if (!isInventory(data.plants)) throw new Error('Le fichier des plantes contient des données invalides.');
  return data.plants;
}

export function getStats(plants) {
  return {
    references: plants.length,
    quantity: plants.reduce((sum,p)=>sum+p.quantity,0),
    value: plants.reduce((sum,p)=>sum+Math.round(p.price*100)*p.quantity,0)/100,
    critical: plants.filter(stockIsCritical).length,
    byCategory: categories.map(category => ({
      category,
      quantity: plants.filter(p=>p.category===category).reduce((sum,p)=>sum+p.quantity,0)
    }))
  };
}
