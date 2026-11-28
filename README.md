# Info CPNS 2026

Situs pencarian informasi CPNS 2026 untuk masyarakat. Tampilan mengutamakan HP, bahasa sederhana, dan setiap instansi selalu punya tiga tombol: **Daftar di BKN**, **Situs resmi**, dan **Dokumen** pengumuman.

Instansi: BSSN, Mahkamah Agung, Kejaksaan RI, Kementerian Hukum, BPK, Kementerian Koperasi.

## Isi folder

```
cpns-2026/
├── index.html          Halaman utama
├── about.html          Halaman profil pembuat
├── assets/
│   ├── style.css       Tampilan
│   ├── config.js       Pengaturan AI (opsional)
│   ├── profile.js      Profil pembuat (edit sesukamu)
│   ├── data.js         Data instansi dan formasi (edit di sini)
│   ├── app.js          Logika pencarian
│   └── favicon.svg
├── dokumen/            PDF pengumuman resmi (6 file)
├── worker/
│   └── gemini-proxy.js Proxy aman untuk Gemini (opsional)
└── .nojekyll
```

## Cara upload ke GitHub (tanpa perintah, lewat browser)

1. Buka github.com, login, klik **New repository**. Beri nama, misalnya `info-cpns-2026`, pilih **Public**, lalu **Create repository**.
2. Di halaman repo, klik **uploading an existing file**.
3. Ekstrak file ZIP ini di komputer. Buka foldernya, pilih **semua isi** (`index.html`, `assets`, `dokumen`, `worker`, `README.md`) lalu seret ke halaman GitHub. Pastikan `index.html` ada di paling atas repo, bukan di dalam folder lain.
4. Klik **Commit changes**.
5. Buka **Settings > Pages**. Di bagian **Build and deployment**, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
6. Tunggu 1 sampai 2 menit. Alamat situs muncul di halaman yang sama: `https://USERNAME.github.io/info-cpns-2026/`.

Jika file `.nojekyll` tidak ikut terunggah (file tersembunyi), tidak apa-apa. Situs tetap jalan.

## Cara upload lewat Git (opsional)

```bash
cd cpns-2026
git init
git add .
git commit -m "Situs info CPNS 2026"
git branch -M main
git remote add origin https://github.com/USERNAME/info-cpns-2026.git
git push -u origin main
```

Lalu aktifkan Pages seperti langkah 5 di atas.

## Mengaktifkan AI Gemini (opsional)

AI hanya dipakai untuk **membaca kata kunci** dari kalimat pengguna. Jawaban tetap diambil dari `assets/data.js`, bukan karangan AI. Tanpa AI, pencarian tetap berjalan.

**Jangan tulis API key di repo publik.** Siapa pun bisa mengambilnya. Cara aman:

1. Buat akun di cloudflare.com, buka **Workers & Pages > Create > Worker**.
2. Tempel isi `worker/gemini-proxy.js`, lalu **Deploy**.
3. Di **Settings > Variables**, tambahkan `GEMINI_KEY` (tipe Secret, isi API key Gemini) dan `ALLOWED_ORIGIN` (isi `https://USERNAME.github.io`).
4. Salin alamat Worker, lalu isi di `assets/config.js`:

```js
const CFG={PROXY_URL:"https://nama-worker.akunmu.workers.dev",GEMINI_KEY:"",MODEL:"gemini-2.5-flash"};
```

## Memperbarui data

Buka `assets/data.js`. Bagian `INS` berisi data instansi dan tautan. Bagian `F` berisi satu baris per jabatan dengan format:

```
instansi|jabatan|jenjang|jurusan|jumlah|catatan
```

Jika jadwal berubah, edit `JADWAL` di bagian atas `assets/app.js`.

## Profil pembuat

Halaman `about.html` menampilkan profil pembuat. Semua datanya ada di `assets/profile.js` (nama, peran, bio, foto, Instagram, LinkedIn, GitHub, email, Google Scholar, situs web, WhatsApp). Kosongkan sebuah nilai untuk menyembunyikan tombolnya. Nama di footer halaman utama ikut berubah otomatis.

Ikon tombol medsos: taruh file PNG/SVG di `assets/icons/` (instagram, linkedin, github, email, scholar, website, whatsapp). Lihat `assets/icons/README.txt`.

## Lampiran sumber

Setiap informasi punya baris **Sumber** di bawahnya (dokumen, bab atau poin, dan halaman PDF). Datanya ada di `REF` pada `assets/data.js`, dengan format `[bagian, halaman]`. Jika kamu mengubah data, perbarui juga `REF`.

## Catatan

- Ini ringkasan tidak resmi. Selalu cocokkan dengan pengumuman asli.
- Kementerian Koperasi: daftar jurusan per jabatan ada di Lampiran I dokumen, belum dimasukkan ke data.
- Pendaftaran CPNS gratis. Laporkan calo lewat kontak resmi instansi.
