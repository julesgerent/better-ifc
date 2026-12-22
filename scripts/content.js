console.log("Extension chargée");
console.log("Made by Jules Gerent");
console.log("Aucune IA utilisée pour cette extension.");

// tr = ligne d'un tableau, td = cellule

const table = document.querySelector(".table-notes");
const allRows = table.querySelectorAll("tbody tr");

function comma2dot(input) {
  return Number((input + "").replace(",", "."));
}

let totalPoints = 0;
let totalCoeff = 0;

for (const row of allRows) {
    // cellules
    const cells = row.querySelectorAll("td");
    const noteCell = cells[4];
    const coeffCell = cells[6];

    const note = comma2dot(noteCell.textContent);
    const coeff = comma2dot(coeffCell.textContent);

    totalPoints += note * coeff;
    totalCoeff += coeff;
}

const moy = totalPoints / totalCoeff;

const printMoy = document.createElement("p");
printMoy.classList.add("better-ifc-moyenne");
printMoy.textContent = "Moyenne générale : " + moy.toFixed(2);

const moyLocation = document.querySelector(".dataTables_info");
moyLocation.insertAdjacentElement("beforebegin", printMoy);






// watermark
const printWatermark = document.createElement("p");
printWatermark.classList.add("pull-right", "better-ifc-watermark");
printWatermark.textContent = "& better-ifc";

const watermarkLocation = document.querySelector(".box-footer .pull-right");
watermarkLocation.insertAdjacentElement("beforeend", printWatermark);