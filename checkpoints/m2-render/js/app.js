/* CHECKPOINT M2 - KARTU DI LAYAR: data dari M1 digambar menjadi kartu. */

// Alamat dasar API: satu konstanta, dipakai semua permintaan
const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

// M0: pegang empat elemen yang kita butuhkan
const form = document.querySelector("#searchForm");
const input = document.querySelector("#searchInput");
const result = document.querySelector("#result");
const randomButton = document.querySelector("#randomButton"); // masih tidur, dibangunkan di M5

// M0: kabel form — cegah reload halaman, panggil pencarian
form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchPokemon();
});

// M2: gambar kartu Pokémon dari data mentah
function renderPokemon(pokemon) {
  const types = pokemon.types.map((item) => item.type.name).join(", ");
  const imageUrl = pokemon.sprites.front_default;

  result.innerHTML = `
    <article class="pokemon-card">
      <img src="${imageUrl}" alt="${pokemon.name}">
      <h2>${pokemon.name}</h2>
      <p>#${String(pokemon.id).padStart(3, "0")}</p>
      <p>Type: ${types}</p>
      <p>Height: ${pokemon.height} | Weight: ${pokemon.weight}</p>
    </article>
  `;
}

// M1: fetch pertama — masih hardcode "pikachu"
async function searchPokemon() {
  const response = await fetch(`${BASE_URL}/pikachu`);
  const pokemon = await response.json();
  console.log(pokemon); // masih menyala: bandingkan Console vs layar
  renderPokemon(pokemon);
}
