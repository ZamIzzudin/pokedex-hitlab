/* CHECKPOINT M1 - FETCH PERTAMA: data Pikachu tiba dari server (masih hardcode). */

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

// M1: fetch pertama — masih hardcode "pikachu", hasilnya dilihat di Console
async function searchPokemon() {
  const response = await fetch(`${BASE_URL}/pikachu`);
  const pokemon = await response.json();
  console.log(pokemon);
}
