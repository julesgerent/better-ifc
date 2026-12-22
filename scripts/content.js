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


const parMatiere = new Map();

for (const row of allRows) {
    const cells = row.querySelectorAll("td");
    const noteCell = cells[4];
    const coeffCell = cells[6];
    const matiere = cells[2].textContent;

    const note = comma2dot(noteCell.textContent);
    const coeff = comma2dot(coeffCell.textContent);

  if (!parMatiere.has(matiere)) {
    parMatiere.set(matiere, { points: 0, coeffs: 0 });
  }

  parMatiere.get(matiere).points += note * coeff;
  parMatiere.get(matiere).coeffs += coeff;
}

// création nouveau tableau classé par matières

const newTable = document.createElement("table");
newTable.classList.add("table", "table-striped", "table-condensed");
const tableBody = document.createElement("tbody");

for (const [matiere, data] of parMatiere) {
  const ntRow = document.createElement("tr");

  const cellMatiere = document.createElement("td");
  cellMatiere.textContent = matiere;

  const matiereMoy = data.points / data.coeffs;
  const cellMoyenne = document.createElement("td");
  cellMoyenne.textContent = matiereMoy.toFixed(2);

  ntRow.appendChild(cellMatiere);
  ntRow.appendChild(cellMoyenne);
  tableBody.appendChild(ntRow);
}

newTable.appendChild(tableBody);
const titre = document.querySelector(".content-header h1");
titre.insertAdjacentElement("afterend", newTable);





// watermark
const printWatermark = document.createElement("p");
printWatermark.classList.add("pull-right", "better-ifc-watermark");
printWatermark.textContent = "& better-ifc";

const watermarkLocation = document.querySelector(".box-footer .pull-right");
watermarkLocation.insertAdjacentElement("beforeend", printWatermark);