# Panduan Pengajar — Introduction to API

**Durasi:** 90–110 menit (fleksibel 60–120 menit)  
**Audiens:** pemula yang sudah mengenal dasar HTML/CSS/JavaScript.

## Alokasi waktu
- 0–10 menit: frontend/backend/database
- 10–20 menit: API dan pola komunikasi (HTTP, WebSocket, SSE)
- 20–45 menit: REST, endpoint, response, status code, HTTP methods
- 45–60 menit: Postman/Thunder Client dan API Contract
- 60–70 menit: Fetch API dan async/await
- 70–100 menit: mini project Pokedex

## Persiapan
1. Pastikan browser dan VS Code tersedia.
2. Install Live Server (opsional).
3. Siapkan Postman atau Thunder Client.
4. Tes endpoint: https://pokeapi.co/api/v2/pokemon/pikachu
5. Internet harus aktif saat praktik.

## Catatan pengajar
- API adalah antarmuka/kontrak, bukan database.
- REST adalah gaya desain API; HTTP adalah protokol yang umum digunakan.
- WebSocket cocok untuk komunikasi dua arah persisten; SSE untuk update server-ke-client.
- `fetch()` tidak otomatis reject untuk HTTP 404/500. Periksa `response.ok`.
- PokeAPI dalam latihan ini digunakan untuk GET.

## Source code mini project

### index.html
```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mini Pokedex</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>Mini Pokedex</h1>
    <form id="searchForm">
      <input id="searchInput" placeholder="Contoh: pikachu" autocomplete="off">
      <button type="submit">Cari</button>
    </form>
    <div id="result" aria-live="polite"></div>
  </main>
  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
* { box-sizing: border-box; }
body {
  margin: 0; padding: 40px 16px;
  font-family: Arial, sans-serif;
  background: #f4f6fb; color: #1c2636;
}
main { max-width: 720px; margin: auto; text-align: center; }
form { display: flex; gap: 8px; justify-content: center; }
input, button { padding: 12px 14px; font-size: 16px; border-radius: 8px; }
input { width: min(360px, 70vw); border: 1px solid #cbd5e1; }
button { border: 0; background: #2457d6; color: white; cursor: pointer; }
.pokemon-card {
  margin: 24px auto; max-width: 340px; padding: 24px;
  border-radius: 16px; background: white;
  box-shadow: 0 8px 24px #1b2b4518;
}
.pokemon-card img { width: 160px; image-rendering: pixelated; }
.error { color: #b42318; }
```

### script.js
```javascript
const BASE_URL = "https://pokeapi.co/api/v2/pokemon";
const form = document.querySelector("#searchForm");
const input = document.querySelector("#searchInput");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchPokemon();
});

async function searchPokemon() {
  const name = input.value.trim().toLowerCase();
  if (!name) {
    result.textContent = "Masukkan nama Pokémon terlebih dahulu.";
    return;
  }

  result.textContent = "Memuat data...";
  try {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(name)}`);
    if (!response.ok) {
      if (response.status === 404) throw new Error("Pokémon tidak ditemukan.");
      throw new Error(`Request gagal: ${response.status}`);
    }
    const pokemon = await response.json();
    renderPokemon(pokemon);
  } catch (error) {
    result.textContent = error.message || "Terjadi kesalahan jaringan.";
  }
}

function renderPokemon(pokemon) {
  const types = pokemon.types.map(item => item.type.name).join(", ");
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
```

## Saran penyampaian
- Jangan jelaskan seluruh JSON PokeAPI. Minta peserta mencari field `name`, `id`, `sprites`, dan `types`.
- Saat demo Postman, minta peserta menebak status code sebelum klik Send.
- Pada mini project, berhenti setelah tiap langkah dan beri waktu peserta mencoba sendiri.
- Jika waktu terbatas, jadikan styling dan bonus challenge sebagai pekerjaan rumah.
