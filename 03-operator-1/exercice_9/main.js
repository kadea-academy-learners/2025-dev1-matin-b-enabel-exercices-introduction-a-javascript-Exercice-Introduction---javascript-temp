const maison = 60000000;
const terrains = 40000000;
const liquides = 20000000;

const totalHeritage = maison + terrains + liquides;
console.log("Patrimoine total :", totalHeritage, "CDF");

// Répartition du patrimoine
const partParEnfant = (totalHeritage * 0.75) / 3; // 75% du patrimoine divisé par 3 enfants

const paul = partParEnfant; // Paul
const marie = partParEnfant; // Marie

// Part d'Alain à partager entre Éric et Claire
const alain = partParEnfant;
const eric = alain / 2;
const clair = alain / 2;


const madameMukuna = (totalHeritage * 0.25) / 3;
const joseph = (totalHeritage * 0.25) / 3;
const sarah = (totalHeritage * 0.25) / 3;


// Affichage final

console.log("\n--- Parts individuelles ---");
console.log("Paul :", paul, "CDF");
console.log("Marie :", marie, "CDF");
console.log("Éric :", eric, "CDF");
console.log("Claire :", clair, "CDF");
console.log("Madame MUKUNA :", madameMukuna, "CDF");
console.log("Joseph :", joseph, "CDF");
console.log("Sarah :", sarah, "CDF");


module.exports = {
  paul,
  marie,
  alain,
  eric,
  clair,
  madameMukuna,
  joseph,
  sarah,
};
