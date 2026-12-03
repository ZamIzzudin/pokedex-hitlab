/* CHECKPOINT M3 - PENCARIAN NYATA: kata di kotak input yang dicari. */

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

// M3: pesan galat seragam — dipakai validasi input dan try/catch (M4)
function showError(message) {
  result.innerHTML = `<p class="error">${message}</p>`;
}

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

// M3: baca input sungguhan — rapikan, amankan, kirim
async function searchPokemon() {
  const name = input.value.trim().toLowerCase();
  if (!name) {
    showError("Masukkan nama Pokémon terlebih dahulu.");
    return;
  }

  const response = await fetch(`${BASE_URL}/${encodeURIComponent(name)}`);
  const pokemon = await response.json();
  renderPokemon(pokemon);
}
