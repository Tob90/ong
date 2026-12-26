//lire et afficher ma balise h1 titre
const contentOfH1Tags = document.getElementsByTagName("h1");
console.log(contentOfH1Tags);

// Recuperation des element du DOM HTML(arbre de ma page), ici contenu de la class accroche
const firstH1 = contentOfH1Tags[0];
console.log(firstH1.innerHTML);
