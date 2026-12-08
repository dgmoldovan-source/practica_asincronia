
const charImg =  document.querySelector(".random-image");

let numRandom = Math.floor(Math.random() * 150 + 1);
console.log(numRandom);
let pokemonUrl = "https://pokeapi.co/api/v2/pokemon/"+numRandom;

let pokemonImgUrl= "";

function getPokemonImg() {
  return fetch(pokemonUrl)
  .then((response) => response.json())
  .then((data) => {
    pokemonImgUrl = data.sprites.other.home.front_default;
    console.log(pokemonImgUrl);
    return pokemonImgUrl;
  })
  .catch((error) => {
    console.error(error); 
  });
}



async function updateCharImg() {
  charImg.src = await getPokemonImg();
}

updateCharImg();