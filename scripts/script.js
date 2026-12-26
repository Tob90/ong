let baliseTitre = document.getElementsByClassName("accroche");
console.log(baliseTitre.innerText);

/**recuperer par tag/balise
const baliseTitre = document.getElementsByTagName("h1")
let contenueDeBaliseTitre = baliseTitre[0];
console.log(contenueDeBaliseTitre.innerText);

//Autre manière plus class de faire l'affichage

//poser la condition si et sinon

/**if (baliseTitre.length > 0) {
  let contenuDeBaliseTitre = baliseTitre[0];
  console.log(
    "Le contenu de votre balise est :",
    contenuDeBaliseTitre.innerHTML,
  );
} else {
  console.log("Aucune balise h1 trouvée !");
}*/

const button = document.getElementById("explore");
console.log("Let's go : ", button.innerHTML);
