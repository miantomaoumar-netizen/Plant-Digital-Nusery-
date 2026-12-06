
const titrePage = document.querySelector("header h1");
console.log(titrePage);

titrePage.textContent = "Une pepinière de Laitue";

const cartes = document.querySelectorAll(".carte");
console.log(`Il y a ${cartes.length} étapes`);

cartes.forEach(function (carte, index) {
  const titre = carte.querySelector("h2");
  console.log(`${index + 1} : ${titre.textContent}`);
});