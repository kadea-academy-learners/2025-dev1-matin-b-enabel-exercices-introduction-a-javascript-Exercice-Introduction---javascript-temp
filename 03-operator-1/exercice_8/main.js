const salaireMensuel = 500;

let loyer = salaireMensuel * 0.3 ;      // 30% du salaire
let nourriture = salaireMensuel * 0.2 ; // 20% du salaire
let transport = salaireMensuel * 0.1 ;  // 10% du salaire

let autresDepenses = 50;
autresDepenses += 25;

let totalDepenses = loyer + nourriture + transport + autresDepenses;

let reste = salaireMensuel - totalDepenses;

// Affichage des résultats
if (reste >= 100) {
    console.log ("Budget bien géré")
} else {
    console.log ("Attention, budget serré")
};

// Ajout de la catégorie "loisirs" et recalcul du total des dépenses et du reste
let loisirs = salaireMensuel * 0.15;
NouveauTotalDepenses = totalDepenses + loisirs;
NouveauReste = salaireMensuel - NouveauTotalDepenses;

// Affichage des pourcentages
console.log("\n--- Pourcentages du salaire par catégorie ---");
console.log("Loyer :", (loyer / salaireMensuel) * 100 + "%");
console.log("Nourriture :", (nourriture / salaireMensuel) * 100 + "%");
console.log("Transport :", (transport / salaireMensuel) * 100 + "%");
console.log("Autres dépenses :", (autresDepenses / salaireMensuel) * 100 + "%");
console.log("Loisirs :", (loisirs / salaireMensuel) * 100 + "%");

// Augmentation de 10% du salaire
let nouveauSalaire = salaireMensuel * 1.10;

// Recalcul des dépenses avec le nouveau salaire
let loyerAug = nouveauSalaire * 0.30;
let nourritureAug = nouveauSalaire * 0.20;
let transportAug = nouveauSalaire * 0.10;
let loisirsAug = nouveauSalaire * 0.15;
let autresDepensesAug = 75; // reste le même qu'avant

let totalDepensesAug = loyerAug + nourritureAug + transportAug + loisirsAug + autresDepensesAug;
let resteAug = nouveauSalaire - totalDepensesAug;

console.log("\n--- Après augmentation de 10% du salaire ---");
console.log("Nouveau salaire :", nouveauSalaire + " FC");
console.log("Total des dépenses :", totalDepensesAug + " FC");
console.log("Reste :", resteAug + " FC");

// Vérifier si les dépenses dépassent 90% du salaire
if (totalDepensesAug > nouveauSalaire * 0.9) {
    console.log("Dépenses trop élevées, réduisez vos charges");
} else {
    console.log("Les dépenses restent raisonnables");
}


module.exports = {
  salaireMensuel,
  loyer,
  nourriture,
  transport,
  autresDepenses,
  totalDepenses,
  reste
};
