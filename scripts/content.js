console.log("Extension chargée");
console.log("Made by Jules Gerent");
console.log("Aucune IA utilisée pour cette extension.");

// tr = ligne d'un tableau, td = cellule

const table = document.querySelector(".table-notes");
table.classList.add("better-ifc-hidden");
const allRows = table.querySelectorAll("tbody tr");

function comma2dot(input) {
  return Number((input + "").replace(",", "."));
}

function dot2comma(input) {
  return (input + "").replace(".", ",");
}

let totalPoints = 0;
let totalClassPoints = 0;
let totalCoeff = 0;

////////////////////////////////////////////////////////////////////////////////////////////


// switch

const toggleTableLocation = document.querySelector(".box-footer");
const toggleTableSwitch = document.createElement("input");
toggleTableSwitch.type = "checkbox";
toggleTableSwitch.id = "better-ifc-switch";
toggleTableSwitch.classList.add("better-ifc-switch");

const toggleTableLabel = document.createElement("label");
toggleTableLabel.htmlFor = "better-ifc-switch";
toggleTableLabel.classList.remove("label");
toggleTableLabel.classList.add("better-ifc-switch-label");

toggleTableSwitch.addEventListener("change", function () {
  table.classList.toggle("better-ifc-hidden");
  newTable.classList.toggle("better-ifc-hidden");
});

toggleTableLocation.insertAdjacentElement("afterbegin", toggleTableLabel);
toggleTableLocation.insertAdjacentElement("afterbegin", toggleTableSwitch);

const switchText = document.createElement("span");
switchText.textContent = "Afficher le tableau optimisé";
switchText.classList.add("better-ifc-switch-text");
toggleTableLabel.insertAdjacentElement("afterend", switchText);

////////////////////////////////////////////////////////////////////////////////////////////


// calcul + affichage moyenennes g

for (const row of allRows) {
    // cellules
    const cells = row.querySelectorAll("td");
    const noteCell = cells[4];
    const classNoteCell = cells[5];
    const coeffCell = cells[6];

    const note = comma2dot(noteCell.textContent);
    const classNote = comma2dot(classNoteCell.textContent);
    const coeff = comma2dot(coeffCell.textContent);

    totalPoints += note * coeff;
    totalClassPoints += classNote * coeff;
    totalCoeff += coeff;
}

const moy = totalPoints / totalCoeff;
const classMoy = totalClassPoints / totalCoeff;

const printMoy = document.createElement("p");
printMoy.classList.add("better-ifc-moyenneg");
printMoy.textContent = "Moyenne générale : " + dot2comma(moy.toFixed(2));

const classPrintMoy = document.createElement("p");
classPrintMoy.classList.add("better-ifc-moyenneg-classe");
classPrintMoy.textContent = "Moyenne générale de la classe : " + dot2comma(classMoy.toFixed(2));

const moyLocation = document.querySelector(".dataTables_info");
moyLocation.insertAdjacentElement("beforebegin", printMoy);
moyLocation.insertAdjacentElement("beforebegin", classPrintMoy);

////////////////////////////////////////////////////////////////////////////////////////////


// récupération des infos

const parMatiere = new Map();

for (const row of allRows) {
  // cellules  
  const cells = row.querySelectorAll("td");
  
  const dateCell = cells[0];
  const intituleCell = cells[1];
  const matiereCell = cells[2];
  const typeCell = cells[3];
  const noteCell = cells[4];
  const moyclasseCell = cells[5];
  const coeffCell = cells[6];
  
  const date = dateCell.textContent;
  const intitule = intituleCell.textContent;
  const matiere = matiereCell.textContent;
  const type = typeCell.textContent;
  const note = comma2dot(noteCell.textContent);
  const moyClasse = comma2dot(moyclasseCell.textContent);
  const coeff = comma2dot(coeffCell.textContent);
  

  const objNotes = {
    date: date,
    intitulé: intitule,
    type: type,
    note: note,
    moyenneClasse: moyClasse,
    coeff: coeff
  };
  
  if (!parMatiere.has(matiere)) {
    parMatiere.set(matiere, { notes: [] });
  }

  parMatiere.get(matiere).notes.push(objNotes);
}


// affichage nouveau tableau classé par matières

const newTable = document.createElement("table");
newTable.classList.add("table", "table-condensed", "dataTable", "better-ifc-table");
const tableBody = document.createElement("tbody");

for (const [matiere, data] of parMatiere) {
  let points = 0;
  let coeff = 0;

  for (const note of data.notes) {
    points += note.note * note.coeff
    coeff += note.coeff
  }
  const moy= points / coeff;

  // tableau
  const ligneMatiere = document.createElement("tr");
  ligneMatiere.classList.add("better-ifc-matiere");
  const cellMatiere = document.createElement("td");
  cellMatiere.textContent = matiere;
  const cellMoy = document.createElement("td");
  if (moy < 5) {
    cellMoy.classList.add("better-ifc-moy", "better-ifc-moy-0");
  } else
  if (moy >= 5 && moy < 10) {
    cellMoy.classList.add("better-ifc-moy", "better-ifc-moy-5");
  } else
  if (moy >= 10 && moy < 15) {
    cellMoy.classList.add("better-ifc-moy", "better-ifc-moy-10");
  } else
  if (moy >= 15) {
    cellMoy.classList.add("better-ifc-moy", "better-ifc-moy-15");
  }
  cellMoy.textContent = dot2comma(moy.toFixed(2));

  ligneMatiere.appendChild(cellMatiere);
  ligneMatiere.appendChild(cellMoy);
  tableBody.appendChild(ligneMatiere);

  for (const note of data.notes) {
    const ligneNote = document.createElement("tr");
    ligneNote.classList.add("better-ifc-ligneNote");

    const cellType = document.createElement("td");
    cellType.colSpan = 2;
    cellType.textContent = note.type + " : " + dot2comma(note.note);
    
    ligneNote.appendChild(cellType);
    tableBody.appendChild(ligneNote);
  }
}

newTable.appendChild(tableBody);
const oldTable = document.querySelector(".col-sm-12");
oldTable.insertAdjacentElement("beforebegin", newTable);





// watermark
const printWatermark = document.createElement("p");
printWatermark.classList.add("pull-right", "better-ifc-watermark");
printWatermark.textContent = "& better-ifc";

const watermarkLocation = document.querySelector(".box-footer .pull-right");
watermarkLocation.insertAdjacentElement("beforeend", printWatermark);