export function exportCSV(plants) {
const header = "Nom,Prix,Quantité";
const rows = plants.map(plant => plant.name + "," + plant.price + "," + plant.quantity);

const csv = header + "\n" + rows.join("\n");
const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
const url = URL.createObjectURL(blob);
const link = document.createElement("a");
link.href = url
link.download = "plants.csv"
link.click()
}