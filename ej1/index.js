const chosenChar = document.querySelector("#character-list");
const charImg =  document.querySelector(".character-image");

let characters = [];

fetch("https://thronesapi.com/api/v2/Characters")
  .then((response) => response.json())
  .then((data) => {
    characters = data;

    for (const character of characters) {
      const option = document.createElement("option");
      option.innerText = character.fullName;
      option.value = character.fullName;
      chosenChar.appendChild(option);
    }
  })
  .catch((error) => {
    console.error(error); 
  });



function updateCharImg(charName) {
  //console.log(charName);
  selectedChar =  characters.find((character) => character.fullName === charName);
  //console.log(selectedChar);
  charImg.src = selectedChar.imageUrl;
}

chosenChar.addEventListener("change", (event) => {
  updateCharImg(event.target.value);
});