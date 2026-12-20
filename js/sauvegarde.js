import { isInventory } from './data.js';

const KEY = 'plants'; // Keep the original key to preserve existing FloraDesk inventories.
export function load() {
  const raw = localStorage.getItem(KEY);
  if (raw === null) return null;
  const plants = JSON.parse(raw);
  if (!isInventory(plants)) throw new Error('Les données locales sont invalides.');
  return plants;
}

export function savePlants(plants) {
  if (!isInventory(plants)) throw new Error('Inventaire invalide.');
  localStorage.setItem(KEY, JSON.stringify(plants));
}
