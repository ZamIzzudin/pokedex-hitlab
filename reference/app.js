/* ============================================================
   SOLUSI LENGKAP - reference/app.js
   Untuk review instruktur: identik dengan checkpoints/m5-random.
   Urutan: M0 kabel form, M1 fetch pertama, M2 kartu di layar,
   M3 pencarian nyata, M4 antisipasi kegagalan, M5 Kejutan (bonus).
   ============================================================ */

// Alamat dasar API: satu konstanta, dipakai semua permintaan
const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

// M0: pegang empat elemen yang kita butuhkan
const form = document.querySelector("#searchForm");
const input = document.querySelector("#searchInput");
const result = document.querySelector("#result");
const randomButton = document.querySelector("#randomButton");

// M0: kabel form — cegah reload halaman, panggil pencarian
form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchPokemon();
});

// M3: pesan galat seragam — dipakai validasi input dan try/catch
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

// M1 + M3 + M4: pencarian lengkap — validasi, loading, galat
async function searchPokemon() {
  const name = input.value.trim().toLowerCase();
  if (!name) {
    showError("Masukkan nama Pokémon terlebih dahulu.");
    return;
  }

  result.textContent = "Memuat data...";
  try {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(name)}`);

    // fetch TIDAK otomatis gagal saat 404/500: kita periksa sendiri
    if (!response.ok) {
      if (response.status === 404) throw new Error("Pokémon tidak ditemukan.");
      throw new Error(`Request gagal: ${response.status}`);
    }

    const pokemon = await response.json();
    renderPokemon(pokemon);
  } catch (error) {
    showError(error.message || "Terjadi kesalahan jaringan.");
  }
}

// M5 (bonus): bangunkan tombol Kejutan — nomor acak 1 sampai 1025
randomButton.addEventListener("click", () => {
  const idAcak = Math.floor(Math.random() * 1025) + 1;
  input.value = idAcak; // perlihatkan nomor kejutannya di kotak input
  searchPokemon();
});
