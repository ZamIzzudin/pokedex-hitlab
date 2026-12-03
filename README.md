# Mini Pokedex

Template Mini Pokedex untuk sesi live coding **Introduction to API** (slot 30 menit di menit 70–100 sesi 90–110 menit, peserta sudah mengenal dasar HTML/CSS/JavaScript dan DOM). Vanilla JavaScript murni: tanpa build, tanpa dependensi, tanpa instalasi — `fetch` bawaan browser, bukan axios.

> Aplikasi ini murni GET ke PokeAPI: kita membaca data publik, tidak mengirim apa pun. Mengirim data (POST dan kawan-kawannya) adalah materi sesi berikutnya.

## 1. Cara menjalankan

1. Clone atau download repo ini, lalu ekstrak bila perlu.
2. Pastikan internet aktif — data Pokémon hidup di `https://pokeapi.co`, bukan di repo ini.
3. Buka foldernya di file manager, klik dua kali `index.html`.

Karena PokeAPI mengirim header CORS terbuka, membuka file langsung umumnya berhasil. Bila muncul error CORS di Console: buka lewat VS Code dengan ekstensi Live Server (klik kanan `index.html`, pilih "Open with Live Server"). Live Server juga wajib untuk rencana darurat offline (bagian 4).

## 2. Arena eksplorasi: Console

Sesi ini punya arena latihan paling sederhana: Console (F12), tanpa file apa pun. Saat milestone M1, buka tab Console dan tempel pegangan berikut (await di baris atas Console didukung Chrome/Edge/Firefox modern):

```js
const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
const data = await response.json();
console.log(data);
```

Lalu kerjakan misi dari instruktur: cari field `name`, `id`, `sprites`, dan `types` di dalam objek raksasa itu. Refresh tidak menghapus apa pun di Console — bebas berantakan.

### Ritual tiga gerakan

Simpan (Ctrl+S), refresh (F5), lihat hasilnya. Masih sama seperti sesi DOM — ditambah satu gerakan baru hari ini: **Network tab** (F12) untuk melihat permintaan HTTP kita berangkat dan pulang.

### Tiga masalah paling umum

| Gejala | Penyebab paling sering | Obat |
| --- | --- | --- |
| `TypeError: Failed to fetch` | Internet mati, atau salah ketik URL | Cek koneksi; cek `BASE_URL` huruf per huruf |
| Halaman reload tiap klik Cari, Console terhapus | `event.preventDefault()` belum ditulis | Kembali ke blok listener form |
| Kartu tidak muncul, Console sunyi | Lupa `await` di depan `fetch`/`response.json()` | Tambahkan `await`; Promise pending tidak error |

## 3. Peta milestone M0-M5

HTML dan CSS sudah jadi (termasuk tombol Kejutan yang masih tidur). Seluruh JavaScript ditulis peserta sendiri di `js/app.js` mengikuti instruktur, bertahap per milestone:

| Milestone | Yang dikerjakan | Konsep API | Checkpoint |
| --- | --- | --- | --- |
| M0 | Kabel form: submit + `preventDefault` + baca input | jembatan dari sesi DOM | - |
| M1 | `fetch` pertama (hardcode pikachu), `await`, `response.json()` | GET, request/response, JSON | `checkpoints/m1-fetch` |
| M2 | `renderPokemon()`: kartu di layar (nama, nomor, sprite, types) | membaca field respons | `checkpoints/m2-render` |
| M3 | Pencarian nyata: `input.value`, `trim`, `toLowerCase`, `encodeURIComponent`, validasi kosong | sanitasi input, menyusun URL | `checkpoints/m3-search` |
| M4 | `response.ok`, 404, `try`/`catch`, pesan galat | status code, penanganan galat | `checkpoints/m4-error` |
| M5 | Tombol Kejutan: nomor acak 1–1025 | bonus | `checkpoints/m5-random` |

Catatan: **M5 bersifat bonus**, boleh dilewati bila waktu menipis — jadikan PR. Aplikasi sudah lengkap sebagai klien GET sesudah M4.

Cara pakai checkpoint (untuk peserta yang tertinggal): buka folder checkpoint pada milestone terakhir yang selesai di kelas, lalu buka `index.html` di dalamnya. Tiap folder checkpoint berdiri sendiri (HTML + CSS + JavaScript pada tahap itu) supaya cukup dibuka langsung, tanpa menyalin-menempel. Setelah itu, lanjutkan mengetik di `js/app.js` milikmu dari kondisi tersebut.

## 4. Catatan untuk instruktur

Urutan demo penutup (setelah M4 atau M5):

1. Minta peserta refresh halaman: kartu pencarian terakhir hilang. Server tidak mengingat kita — tiap pencarian adalah permintaan baru yang berdiri sendiri (stateless).
2. Buka Console, tempel pegangan dari bagian 2: perlihatkan bahwa `fetch` bisa dipanggil langsung dari Console tanpa HTML/form.
3. Demo galat: cari nama yang tidak ada → 404; matikan internet lewat DevTools → Network → Offline → `catch` yang menangkap.
4. Tutup dengan teaser sesi berikutnya: sejauh ini semua permintaan kita GET (membaca). Mengirim data — login, posting, to-do tersimpan — butuh POST, dan itu cerita nanti.

Rencana darurat internet mati di tengah sesi:

1. Jangan panik. `reference/pikachu.json` adalah salinan respons asli (dipangkas) yang tersimpan di repo ini.
2. Jalankan lewat Live Server (`http://localhost`, bukan `file://` — browser memblokir fetch antar file lokal).
3. Ubah satu baris di `js/app.js`: `const response = await fetch(\`${BASE_URL}/pikachu\`)` menjadi `const response = await fetch("reference/pikachu.json")`. Semua milestone tetap jalan (termasuk eksplorasi JSON di Console); hanya pencarian nama lain dan 404 yang tidak tersedia.

## 5. Pemecahan masalah

- **`TypeError: Failed to fetch`**: cek internet dulu, lalu ejaan URL. Bila internet hidup tapi tetap gagal saat membuka file langsung (bukan via Live Server), kemungkinan pembatasan CORS di browsermu — pakai Live Server.
- **`SyntaxError: await is only valid in async functions`**: `await` hanya boleh hidup di dalam fungsi bertanda `async`. Pastikan baris `async function searchPokemon() {` tidak kehilangan kata `async`.
- **Kartu Pokémon muncul tapi gambar kosong**: cek Network tab — sprite di-host di `raw.githubusercontent.com`; bila situs itu terblokir di jaringan kelas, ini bukan salah kode.
- **Perubahan tidak muncul**: simpan file, lalu hard refresh (`Ctrl+F5` atau `Cmd+Shift+R`).

## 6. Struktur folder

```
.
├── README.md
├── naskah-live-coding.md  (naskah instruktur: menit-per-menit, kode & bicaranya)
├── index.html
├── css/
│   └── style.css           (sejak awal; tidak disentuh selama sesi)
├── js/
│   └── app.js              (file live coding: kamu yang mengisi)
├── checkpoints/
│   ├── m1-fetch/       (index.html + css/ + js/ versi M1)
│   ├── m2-render/
│   ├── m3-search/
│   ├── m4-error/
│   └── m5-random/
└── reference/
    ├── app.js              (solusi lengkap, identik M5, untuk review instruktur)
    └── pikachu.json        (salinan respons API — rencana darurat offline)
```

## 7. Kontrak penamaan

ID, kelas, dan nama fungsi berikut terikat dengan materi slide, naskah live coding, dan dokumen `Panduan_Pengajar_Introduction_to_API.md`. Jangan diganti tanpa koordinasi dengan penyusun materi:

- ID: `searchForm`, `searchInput`, `result`, `randomButton`
- Kelas: `pokemon-card`, `error`, `tombol-kejutan`, `kartu`
- Fungsi: `searchPokemon`, `renderPokemon`, `showError`
- Konstanta: `BASE_URL`

Satu penyempurnaan kecil dibanding dokumen panduan: fungsi pembantu `showError(message)` merapikan tiga tempat pesan galat sekaligus dan mengaktifkan kelas `.error` yang memang sudah disiapkan di CSS panduan. Logika lain identik dengan dokumen.

## 8. Pekerjaan rumah (bonus challenge)

1. **Satuan yang manusiawi**: PokeAPI menyimpan `height` dalam desimeter dan `weight` dalam hektogram. Tampilkan dalam meter dan kilogram (pembagian 10).
2. **Type per baris**: pecah `types` jadi beberapa `<li>`, bukan satu string dengan koma.
3. **Nomor juga jalan**: pencarian `25` seharusnya menemukan Pikachu — sudah jalan otomatis? Buktikan, lalu jelaskan mengapa.
4. **Riwayat pencarian**: simpan 5 pencarian terakhir di array dan tampilkan sebagai tautan yang bisa diklik (penghubung ke sesi DOM sebelumnya).

---

Template untuk sesi live coding. Selamat ngoding.
