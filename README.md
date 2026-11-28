# Info CPNS 2026

Situs ringkasan tidak resmi untuk membantu calon pelamar membaca pengumuman seleksi CPNS 2026 dari enam instansi. Semua informasi bersumber dari dokumen resmi dan disertai rujukan bagian serta nomor halaman PDF.

**Instansi:** BSSN, Mahkamah Agung, Kejaksaan RI, Kementerian Hukum, BPK, Kementerian Koperasi.

> Situs ini bukan sumber resmi. Keputusan akhir selalu mengikuti pengumuman instansi dan BKN (SSCASN).

## Fitur

- Pencarian formasi berdasarkan jurusan, jabatan, instansi, dan jenjang pendidikan.
- Pencocokan cerdas: sinonim, penulisan jenjang yang beragam (S-1, strata 1, diploma 3), dan toleransi salah ketik, tanpa AI.
- Pertanyaan cepat untuk jadwal, syarat, tes SKD/SKB, cara daftar, penipuan, formasi khusus, dan SKL/ijazah sementara (kata kunci: skl, ijazah, belum punya ijazah), lengkap dengan rujukan halaman tiap dokumen.
- Lampiran sumber di setiap informasi (dokumen, bab, halaman PDF) dengan tautan langsung.
- Tombol Daftar di BKN, situs resmi instansi, dan dokumen pengumuman.
- Tampilan responsif (HP, tablet, desktop) dengan mode terang dan gelap otomatis.
- **Dua mode pencarian** yang dipilih lewat checklist:
  - **Mode Cepat (default):** mencocokkan kata kunci jurusan atau jabatan secara instan di perangkat, tanpa AI dan tanpa kuota.
  - **Mode AI (opsional):** centang _Gunakan Pencarian AI_ untuk mengetik dengan kalimat bebas, misalnya "saya lulusan TI mau daftar di BPK". AI hanya mengambil kata kunci dari kalimat itu, lalu hasil ditampilkan dari data situs. Jika kata kunci tidak ketemu, baru AI menjawab berdasarkan data teks situs.
- Jika AI sibuk atau kuota habis, situs otomatis kembali ke Mode Cepat.

## Teknologi

HTML, CSS, dan JavaScript murni. Tanpa framework dan tanpa proses build, sehingga dapat langsung di-host di GitHub Pages. Opsional: Cloudflare Worker sebagai proxy aman untuk Gemini.

## Struktur proyek

```
cpns-2026/
├── index.html            Halaman utama
├── about.html            Profil pembuat
├── assets/
│   ├── style.css         Tampilan
│   ├── app.js            Logika pencarian, mode AI, dan tampilan
│   ├── match.js          Sinonim dan pencocokan kata kunci
│   ├── data.js           Data instansi, formasi, dan rujukan sumber
│   ├── profile.js        Profil pembuat
│   ├── config.js         Pengaturan AI (opsional)
│   ├── icons/            Ikon tombol medsos (PNG/SVG)
│   └── favicon.svg
├── dokumen/              PDF pengumuman resmi (6 file)
├── worker/
│   └── gemini-proxy.js   Proxy Cloudflare untuk Gemini (opsional)
└── .nojekyll
```

## Menjalankan secara lokal

Tidak perlu instalasi. Buka `index.html` di browser, atau jalankan server sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Deploy ke GitHub Pages

1. Buat repositori publik, misalnya `info-cpns-2026`.
2. Unggah **seluruh isi** folder proyek. Pastikan `index.html` berada di root repositori.
3. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Situs aktif dalam 1 sampai 2 menit di `https://USERNAME.github.io/info-cpns-2026/`.

## Mengaktifkan Mode AI (opsional)

Tanpa AI, Mode Cepat tetap berjalan normal. Saat Mode AI dicentang, AI membaca kalimat pengguna dan mengambil kata kunci (jurusan, jabatan, instansi, topik). Hasil ditampilkan dari data situs berdasarkan kata kunci itu. Hanya jika tidak ada yang cocok, AI menjawab berdasarkan data teks situs. PDF tidak dikirim ke AI. Jawaban AI bisa keliru, jadi selalu cocokkan dengan pengumuman resmi.

**Jangan menulis API key di repositori publik.** Gunakan Cloudflare Worker:

1. Buat satu atau beberapa API key di [Google AI Studio](https://aistudio.google.com).
2. Di Cloudflare buka **Workers & Pages > Create > Worker**, lalu tempel isi `worker/gemini-proxy.js` dan **Deploy**.
3. Di **Settings > Variables and Secrets** tambahkan:
   - `GEMINI_KEY` (Secret): satu atau beberapa API key Gemini, dipisah koma (`key1,key2,key3`).
   - `ALLOWED_ORIGIN` (Text): `https://USERNAME.github.io` tanpa garis miring di akhir.
   - Opsional: buat KV namespace dan hubungkan lewat **Bindings** dengan nama variabel `CACHE` untuk cache jawaban.
4. Isi alamat Worker di `assets/config.js`:

```js
const CFG = {
  PROXY_URL: "https://nama-worker.akun.workers.dev",
  GEMINI_KEY: "",
  MODEL: "gemini-2.5-flash",
};
```

### Menghemat kuota gratis

Kuota gratis Gemini terbatas, jadi Worker dirancang agar kuota "bergulir":

- **Cache 24 jam (opsional):** dengan KV binding `CACHE`, pertanyaan yang sama persis tidak memakai kuota lagi.
- **Rotasi key:** jika satu key terkena batas (HTTP 429), Worker pindah ke key berikutnya. Gunakan key dari project Google Cloud milik sendiri.
- **Satu model, banyak key:** Worker fokus ke `gemini-3.5-flash` (konstanta `MODELS`) dan memutar banyak key. Key yang kena limit diistirahatkan 5 menit, dan model cadangan bisa ditambahkan di `MODELS`.
- **Fallback di situs:** jika semuanya habis, pengguna melihat pesan singkat dan pencarian dialihkan ke Mode Cepat.

Pantau pemakaian di AI Studio.

## Memperbarui data

| Yang diubah                      | Lokasi                                                                                                   |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Data instansi dan tautan         | `INS` di `assets/data.js`                                                                                |
| Formasi per jabatan              | `F` di `assets/data.js`, format `instansi\|jabatan\|jenjang\|jurusan\|jumlah\|catatan`                   |
| Rujukan sumber (bab dan halaman) | `REF` di `assets/data.js`, format `[bagian, halaman]`                                                    |
| Jadwal                           | `JADWAL` di bagian atas `assets/app.js`                                                                  |
| Sinonim pencarian                | `SYNRAW` di `assets/match.js`, format `kata1,kata2\|istilah di data`                                     |
| Profil dan medsos                | `assets/profile.js` (kosongkan nilai untuk menyembunyikan tombol)                                        |
| Ikon medsos                      | `assets/icons/` dengan nama `instagram`, `linkedin`, `github`, `email`, `scholar`, `website`, `whatsapp` |

Setelah mengubah data, perbarui juga `REF` dan pastikan total formasi per instansi (`tot`) sesuai dengan penjumlahan baris jabatannya. Data ini juga dikirim ke AI sebagai konteks, jadi pembaruan di `INS` dan `JADWAL` otomatis ikut terbaca Mode AI.

## Cakupan dan keterbatasan

- Daftar jurusan per jabatan Kementerian Koperasi belum dimasukkan. Datanya ada di Lampiran I dokumennya.
- Jadwal dan ketentuan dapat berubah. Selalu cek SSCASN dan situs instansi.
- Mode AI bergantung pada kuota gratis dan dapat sewaktu-waktu tidak tersedia.
- Pendaftaran dan seluruh tahapan CPNS tidak dipungut biaya. Laporkan calo melalui kontak resmi instansi.

## Sumber

Seluruh data berasal dari pengumuman resmi seleksi CPNS 2026 yang terbit pada 26 sampai 27 November 2026. Salinan dokumen tersedia di folder `dokumen/`.

## Pembuat

Louders Yoakim Telaumbanua
