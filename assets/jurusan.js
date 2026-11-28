/* ====================================================================
   KAMUS JURUSAN / PROGRAM STUDI DI INDONESIA
   Satu jurusan dipisah koma di luar tanda "=". Format: "Nama=alias=alias".
   Alias hanya untuk nama lain dari jurusan yang SAMA (singkatan / ejaan lain),
   supaya hasil tidak melebar ke jurusan yang berbeda.
   Menambah jurusan: cukup ketik namanya di kelompok mana saja.
   ==================================================================== */
const KAMUS_PT = `
Hukum=Ilmu Hukum,Hukum Bisnis,Hukum Pidana,Hukum Perdata,Hukum Internasional,Hukum Adat,Hukum Administrasi Negara,Hukum Publik,Hukum Ekonomi,
Hukum Ekonomi Syariah=Muamalah=Hukum Ekonomi Islam,Hukum Keluarga Islam=Hukum Keluarga=Ahwal Syakhsiyah=Ahwal Syakhsiyyah=Ahwal Al Syakhsiyah,
Hukum Tata Negara=Hukum Tata Negara Islam=Hukum Tata Negara dan Pidana Islam=Siyasah,Pidana Islam=Hukum Pidana Islam=Jinayah,Perbandingan Mazhab=Perbandingan Mazhab dan Hukum=Syariah Perbandingan Mazhab,
Syariah,Peradilan Agama,Ilmu Falak,Ekonomi Syariah=Ekonomi Islam,Perbankan Syariah,Akuntansi Syariah,Manajemen Syariah,Manajemen Bisnis Syariah,Manajemen Zakat dan Wakaf,Manajemen Haji dan Umrah,Asuransi Syariah,
Pendidikan Agama Islam=PAI,Ilmu Al Quran dan Tafsir,Ilmu Hadis,Aqidah dan Filsafat Islam,Studi Agama Agama,Perbandingan Agama=Studi Perbandingan Agama,Tasawuf dan Psikoterapi,Komunikasi dan Penyiaran Islam=KPI,Bimbingan Konseling Islam,Pengembangan Masyarakat Islam,Manajemen Dakwah,Manajemen Pendidikan Islam,Pendidikan Bahasa Arab,Bahasa dan Sastra Arab=Sastra Arab,Sejarah Peradaban Islam,Pendidikan Islam Anak Usia Dini=PIAUD,Pendidikan Guru Madrasah Ibtidaiyah=PGMI,
Teologi,Pendidikan Agama Kristen=PAK,Pendidikan Agama Katolik,Pendidikan Agama Hindu,Pendidikan Agama Buddha,Misiologi,Pastoral,Musik Gereja,Filsafat,Filsafat Keilahian,

Pendidikan Matematika,Pendidikan Fisika,Pendidikan Kimia,Pendidikan Biologi,Pendidikan IPA,Pendidikan IPS,Pendidikan Bahasa Indonesia=Pendidikan Bahasa dan Sastra Indonesia,Pendidikan Bahasa Inggris,Pendidikan Sastra Inggris,Pendidikan Bahasa Jepang,Pendidikan Bahasa Mandarin,Pendidikan Bahasa Jerman,Pendidikan Bahasa Prancis,Pendidikan Bahasa Daerah,Pendidikan Bahasa Jawa,Pendidikan Bahasa Sunda,Pendidikan Bahasa Batak,
Pendidikan Guru Sekolah Dasar=PGSD,Pendidikan Guru Anak Usia Dini=PG PAUD=PGPAUD=PAUD=Pendidikan Anak Usia Dini,Pendidikan Luar Biasa=PLB=Pendidikan Khusus,Pendidikan Luar Sekolah=Pendidikan Masyarakat=Pendidikan Nonformal,Bimbingan dan Konseling=Bimbingan Konseling=BK,
Pendidikan Pancasila dan Kewarganegaraan=PPKN=PKN,Pendidikan Sejarah,Pendidikan Geografi,Pendidikan Ekonomi,Pendidikan Akuntansi,Pendidikan Administrasi Perkantoran,Pendidikan Tata Niaga,Pendidikan Koperasi,Pendidikan Sosiologi,Pendidikan Antropologi,
Pendidikan Jasmani=Pendidikan Jasmani Kesehatan dan Rekreasi=PJKR=Penjaskesrek=PJOK=Penjas,Pendidikan Kepelatihan Olahraga,Ilmu Keolahragaan=Ilmu Olahraga,
Pendidikan Seni Rupa,Pendidikan Seni Musik=Pendidikan Musik,Pendidikan Seni Tari=Pendidikan Tari,Pendidikan Sendratasik,Pendidikan Seni Drama,
Pendidikan Teknik Mesin,Pendidikan Teknik Elektro,Pendidikan Teknik Elektronika,Pendidikan Teknik Bangunan,Pendidikan Teknik Sipil,Pendidikan Teknik Otomotif,Pendidikan Teknik Informatika,Pendidikan Informatika=Pendidikan Teknologi Informasi=Pendidikan Teknik Informatika dan Komputer=PTIK,Pendidikan Ilmu Komputer,Pendidikan Tata Boga,Pendidikan Tata Busana,Pendidikan Tata Rias,Pendidikan Kesejahteraan Keluarga=PKK,Pendidikan Vokasional,Teknologi Pendidikan,Manajemen Pendidikan=Administrasi Pendidikan,Penelitian dan Evaluasi Pendidikan,Psikologi Pendidikan,Pendidikan Dokter=Kedokteran=Ilmu Kedokteran=Profesi Dokter=Profesi Pendidikan Dokter=Dokter,

Kedokteran Gigi=Pendidikan Dokter Gigi=Profesi Dokter Gigi=Dokter Gigi,Kedokteran Hewan=Pendidikan Dokter Hewan=Dokter Hewan=Veteriner,Keperawatan=Ilmu Keperawatan=Ners=Profesi Ners,Keperawatan Gigi,Kesehatan Gigi,Kesehatan Gigi dan Mulut,Terapis Gigi dan Mulut=Terapi Gigi,Teknik Gigi,Keperawatan Anestesiologi=Penata Anestesi,Kebidanan=Ilmu Kebidanan=Bidan,
Farmasi=Ilmu Farmasi,Farmasi Klinis,Analis Farmasi,Analis Farmasi dan Makanan,Analis Kesehatan=Teknologi Laboratorium Medis=TLM=Teknologi Laboratorium Medik=Analis Medis,
Kesehatan Masyarakat=Ilmu Kesehatan Masyarakat=SKM=Kesmas,Kesehatan Lingkungan=Sanitasi=Sanitasi Lingkungan,Keselamatan dan Kesehatan Kerja=K3=Hiperkes,Administrasi Kesehatan=Administrasi Rumah Sakit=Manajemen Rumah Sakit=Manajemen Pelayanan Rumah Sakit,Promosi Kesehatan,Epidemiologi,Biostatistika,Informatika Kesehatan,Rekam Medis=Rekam Medik=Rekam Medis dan Informasi Kesehatan=Manajemen Informasi Kesehatan,
Gizi=Ilmu Gizi=Gizi Klinik=Nutrisionis,Dietetika,Fisioterapi,Terapi Wicara,Terapi Okupasi=Okupasi Terapi,Akupunktur,Pengobatan Tradisional=Jamu,Ortotik Prostetik,Refraksi Optisi=Optometri,Radiologi=Radiodiagnostik=Teknik Radiodiagnostik dan Radioterapi=Radiografer,Teknik Elektromedik=Elektromedik=Teknologi Elektromedis,Fisika Medis=Fisikawan Medik,Teknologi Bank Darah,Teknik Kardiovaskuler,Biomedik=Ilmu Biomedik,Teknik Biomedis=Teknik Biomedik,Bioinformatika,Psikologi Klinis,

Psikologi=Ilmu Psikologi,Sosiologi=Ilmu Sosiologi,Antropologi=Antropologi Sosial,Kriminologi,Kesejahteraan Sosial=Ilmu Kesejahteraan Sosial,Pekerjaan Sosial,Pembangunan Sosial=Pembangunan Sosial dan Kesejahteraan,Ilmu Sosial,Ilmu Sosial Politik=Sospol,
Politik=Ilmu Politik,Pemerintahan=Ilmu Pemerintahan,Politik Pemerintahan,Hubungan Internasional=Ilmu Hubungan Internasional=HI,Kebijakan Publik=Ilmu Kebijakan Publik=Studi Kebijakan Publik,Manajemen dan Kebijakan Publik,Manajemen Pemerintahan,Manajemen Keamanan,Studi Pembangunan,Perencanaan Pembangunan,Kajian Wilayah,Ketahanan Nasional,
Administrasi,Ilmu Administrasi,Administrasi Negara=Ilmu Administrasi Negara,Administrasi Publik=Ilmu Administrasi Publik,Administrasi Pemerintahan,Administrasi Pembangunan,Administrasi Niaga=Ilmu Administrasi Niaga,Administrasi Bisnis=Ilmu Administrasi Bisnis,Administrasi Perkantoran=Administrasi Tata Perkantoran,Administrasi Keuangan,Administrasi Pajak=Administrasi Perpajakan=Administrasi Fiskal,Administrasi Kearsipan,Administrasi Kesekretariatan,Administrasi Umum,Administrasi Pertanahan,Administrasi Kependudukan,
Komunikasi=Ilmu Komunikasi=Sains Komunikasi=Ilkom Komunikasi,Hubungan Masyarakat=Humas=Public Relations,Jurnalistik=Jurnalisme,Penyiaran=Broadcasting,Periklanan=Advertising,Manajemen Komunikasi,Komunikasi Massa,Komunikasi dan Pengembangan Masyarakat,Komunikasi Digital,Televisi dan Film=Film=Film dan Televisi,Produksi Media,Multimedia,Fotografi,
Perpustakaan=Ilmu Perpustakaan=Perpustakaan dan Sains Informasi=Ilmu Perpustakaan dan Informasi,Kearsipan=Ilmu Kearsipan,Manajemen Informasi dan Dokumen=Manajemen Informasi dan Dokumentasi,Manajemen Informasi dan Komunikasi,Sekretaris=Kesekretariatan,Keprotokolan,

Ekonomi=Ilmu Ekonomi,Ekonomi Pembangunan=Ilmu Ekonomi Pembangunan=Ilmu Ekonomi dan Studi Pembangunan=IESP,Ekonomi Manajemen,Ekonomi Koperasi,Ekonomi Pertanian,Ekonomi Sumber Daya,Ekonomi dan Keuangan Syariah,Ekonomi Keuangan dan Perbankan,Kewirausahaan,Bisnis,Bisnis Digital,Bisnis Internasional,Perdagangan Internasional,
Akuntansi=Ilmu Akuntansi=Akuntan,Akuntansi Sektor Publik,Akuntansi Perpajakan,Akuntansi Keuangan Publik,Akuntansi Bisnis Digital,Akuntansi Lembaga Keuangan Syariah,Akuntansi Manajemen=Akuntansi Manajerial,Komputerisasi Akuntansi,Sistem Informasi Akuntansi,Manajemen Akuntansi,
Perpajakan=Pajak Terapan,Keuangan,Keuangan Publik,Keuangan Negara,Keuangan dan Perbankan=Perbankan=Perbankan dan Keuangan,Perbankan dan Keuangan Digital,Analisis Keuangan,Asuransi=Aktuaria=Ilmu Aktuaria,Kebendaharaan Negara,Penilai=Penilaian Properti,
Manajemen=Ilmu Manajemen,Manajemen Keuangan,Manajemen Pajak,Manajemen Pemasaran=Pemasaran,Manajemen Sumber Daya Manusia=Manajemen SDM=MSDM,Manajemen Sumber Daya Manusia Aparatur,Manajemen Sumber Daya Manusia Sektor Publik,Manajemen Kepegawaian,Manajemen Operasional,Manajemen Bisnis,Manajemen Perkantoran,Manajemen Aset,Manajemen Logistik=Logistik,Manajemen Transportasi,Manajemen Industri,Manajemen Agribisnis,Manajemen Sumber Daya Perairan,Manajemen Hutan,Manajemen Informatika,Manajemen Informasi,Manajemen Sistem Informasi,Manajemen Teknik Informatika,Sistem Informasi Manajemen,Manajemen Risiko,Manajemen Retail,Manajemen Proyek,
Pariwisata=Ilmu Pariwisata,Perhotelan=Manajemen Perhotelan,Usaha Perjalanan Wisata,Destinasi Pariwisata,Manajemen Pariwisata,Tata Boga=Seni Kuliner=Kuliner,Tata Busana=Desain Mode=Fashion,Tata Rias=Kecantikan,

Informatika=Teknik Informatika=Ilmu Informatika,Ilmu Komputer=Ilkom=Computer Science,Sistem Informasi,Teknologi Informasi,Sistem dan Teknologi Informasi,Teknik Komputer,Sistem Komputer,Rekayasa Komputer,Rekayasa Sistem Komputer,Teknik Komputer dan Informatika,Teknik Komputer dan Jaringan=Teknik Komputer Jaringan,Teknologi Komputer,Rekayasa Perangkat Lunak=RPL=Software Engineering,Sains Data=Data Science,Sains Data Spasial,Kecerdasan Buatan=Artificial Intelligence,Keamanan Siber=Rekayasa Keamanan Siber=Siber=Cyber Security,Keamanan Sistem Informasi,Rekayasa Kriptografi=Kriptografi,Rekayasa Perangkat Keras Kriptografi,Sistem Informatika,Teknik Informasi,Teknik Informasi Komunikasi,Teknik Multimedia dan Jaringan,Teknologi Rekayasa Multimedia,Teknologi Game=Pengembangan Gim,Animasi,Teknologi Permainan,

Matematika=Ilmu Matematika,Statistika=Statistik=Ilmu Statistik,Statistika Terapan,Fisika=Ilmu Fisika,Kimia=Ilmu Kimia,Biologi=Ilmu Biologi,Biokimia,Mikrobiologi,Bioteknologi,Rekayasa Hayati,Bioentrepreneurship,Geografi,Geofisika,Meteorologi=Klimatologi,Astronomi,Oseanografi=Oseanologi,Ilmu Lingkungan,Ilmu Aktuaria Terapan,Ilmu Forensik,Instrumentasi,
Teknik Sipil=Rekayasa Sipil,Teknik Sipil dan Lingkungan,Teknik Konstruksi=Teknik Konstruksi Gedung,Teknik Jalan dan Jembatan,Teknik Pengairan=Teknik Sumber Daya Air,Manajemen Konstruksi,Teknik Ekonomi Konstruksi,Arsitektur=Teknik Arsitektur,Arsitektur Lanskap,Arsitektur Interior,Perencanaan Wilayah dan Kota=PWK=Planologi=Teknik Planologi,Teknik Geodesi=Geodesi,Teknik Geomatika=Geomatika,Survei dan Pemetaan,Pertanahan,
Teknik Mesin=Rekayasa Mesin,Teknik Otomotif,Teknik Manufaktur,Mekatronika=Teknik Mekatronika,Teknik Robotika,Teknik Pendingin dan Tata Udara,Teknik Alat Berat,Teknik Perkeretaapian,
Teknik Elektro=Elektro,Teknik Listrik=Teknik Ketenagalistrikan,Teknik Elektronika=Elektronika,Teknik Telekomunikasi=Rekayasa Telekomunikasi,Telekomunikasi,Teknik Tenaga Listrik,Teknik Kendali=Teknik Otomasi,Instrumentasi dan Kontrol,
Teknik Industri=Rekayasa Industri,Teknik Logistik,Teknik Kimia,Teknik Bioproses,Teknik Fisika,Teknik Nuklir,Teknik Material,Teknik Metalurgi,Teknik Metalurgi dan Material,Teknik Tekstil,Teknik Pangan,Teknik Industri Pertanian,
Teknik Lingkungan,Teknik Geologi=Geologi,Teknik Geofisika,Teknik Pertambangan=Pertambangan,Teknik Perminyakan=Perminyakan,Teknik Gas,Teknik Energi,Teknik Energi Terbarukan,Teknik Panas Bumi,
Teknik Perkapalan,Teknik Sistem Perkapalan,Teknik Kelautan,Teknik Transportasi Laut,Nautika,Teknika,Ketatalaksanaan Pelayaran Niaga,Teknik Dirgantara=Teknik Penerbangan=Aeronautika,Aviasi,Lalu Lintas Udara,Transportasi,Transportasi Darat,

Pertanian,Agroteknologi,Agroekoteknologi,Agribisnis,Agronomi,Hortikultura,Ilmu Tanah,Proteksi Tanaman=Hama dan Penyakit Tumbuhan,Pemuliaan Tanaman,Penyuluhan Pertanian,Teknologi Pertanian,Teknik Pertanian,Teknologi Pangan=Ilmu dan Teknologi Pangan,Teknologi Hasil Pertanian,Teknologi Industri Pertanian,Gizi Pangan,
Perkebunan=Budidaya Perkebunan,Kehutanan=Ilmu Kehutanan,Konservasi Sumber Daya Hutan,Teknologi Hasil Hutan,
Peternakan=Ilmu Peternakan,Nutrisi dan Teknologi Pakan,Produksi Ternak,Kesehatan Hewan,Paramedik Veteriner,
Perikanan=Ilmu Perikanan,Budidaya Perairan=Akuakultur,Perikanan Tangkap=Pemanfaatan Sumber Daya Perikanan,Teknologi Hasil Perikanan,Agrobisnis Perikanan,Ilmu Kelautan=Kelautan,

Bahasa Inggris,Sastra Inggris,Bahasa dan Kebudayaan Inggris,Bahasa Inggris untuk Komunikasi Bisnis dan Profesional,Sastra Indonesia=Bahasa dan Sastra Indonesia,Sastra Jepang=Bahasa Jepang,Sastra Mandarin=Sastra Cina=Bahasa Mandarin,Sastra Korea=Bahasa Korea,Sastra Prancis=Bahasa Prancis,Sastra Jerman=Bahasa Jerman,Sastra Belanda,Sastra Rusia,Sastra Spanyol,Bahasa Arab,Sastra Jawa,Sastra Sunda,Sastra Batak,Sastra Daerah,Linguistik,Penerjemahan,
Sejarah=Ilmu Sejarah,Arkeologi,Kajian Budaya,Antropologi Budaya,
Seni Rupa,Seni Rupa Murni=Seni Murni,Kriya=Seni Kriya,Desain Komunikasi Visual=DKV,Desain Grafis,Desain Interior,Desain Produk,Desain Produk Industri=Desain Industri,Desain Tekstil,Musik=Seni Musik,Seni Tari=Tari,Seni Teater=Teater,Seni Karawitan=Karawitan,Etnomusikologi,Pedalangan,Tata Kelola Seni,
Ilmu Pertahanan,Ilmu Kepolisian,Pemasyarakatan,Keimigrasian,Ilmu Intelijen,Meteorologi Terapan
`;
/* SMA / MA / SMK: program peminatan dan kompetensi keahlian */
const KAMUS_SLTA = `
IPA=MIPA,IPS,Bahasa,Keagamaan,Paket C,
Komputer,Teknik Komputer dan Jaringan=Teknik Komputer Jaringan=TKJ,Rekayasa Perangkat Lunak=RPL=Pengembangan Perangkat Lunak dan Gim=PPLG,Teknik Jaringan Komputer dan Telekomunikasi=TJKT,Teknik Informatika,Teknik Informasi dan Komunikasi,Sistem Informatika Jaringan dan Aplikasi=SIJA,Multimedia,Desain Komunikasi Visual=DKV,Animasi,Broadcasting=Penyiaran=Produksi dan Siaran Program Televisi,Audio Video=Teknik Audio Video,
Elektronika=Teknik Elektronika,Teknik Elektronika Industri,Teknik Elektronika Komunikasi,Elektro,Teknik Instalasi Tenaga Listrik=TITL=Teknik Ketenagalistrikan,Mekatronika,Otomasi Industri,
Teknik Mesin,Teknik Pemesinan,Teknik Pengelasan,Teknik Kendaraan Ringan=TKR=Teknik Otomotif=Otomotif,Teknik Sepeda Motor=TSM=Teknik Bisnis Sepeda Motor=TBSM,Teknik Alat Berat,Teknik Bodi Otomotif,
Desain Pemodelan dan Informasi Bangunan=DPIB=Teknik Gambar Bangunan,Teknik Konstruksi dan Perumahan,Bisnis Konstruksi dan Properti,Geomatika,
Teknik Pendingin,Teknik Kimia,Kimia Analis=Analis Kimia,Kimia Industri,Pertambangan,Geologi Pertambangan,Perminyakan,
Akuntansi=Akuntansi dan Keuangan Lembaga=AKL,Perbankan,Otomatisasi dan Tata Kelola Perkantoran=OTKP=Administrasi Perkantoran=Manajemen Perkantoran=MPLB,Bisnis Daring dan Pemasaran=BDP=Pemasaran,Bisnis Retail,Logistik,
Perhotelan,Tata Boga=Kuliner,Tata Busana=Busana,Tata Kecantikan=Tata Rias,Usaha Perjalanan Wisata,
Farmasi,Keperawatan=Asisten Keperawatan,Asisten Dental=Dental Asisten,Teknologi Laboratorium Medik=Analis Kesehatan,Pekerjaan Sosial,
Agribisnis Tanaman,Agribisnis Ternak,Agribisnis Perikanan,Pertanian,Peternakan,Perikanan,Kehutanan,Pengolahan Hasil Pertanian,Nautika Kapal Penangkap Ikan,Nautika Kapal Niaga,Teknika Kapal Niaga,Pelayaran,Penerbangan,Teknik Pesawat Udara,
Seni Rupa,Seni Musik,Seni Tari,Karawitan,Kriya
`;

/* Pekerjaan yang tidak ada di keenam dokumen: langsung dijawab "belum ada informasi" */
const DI_LUAR = "guru,polisi,polri,tni,tentara,prajurit,pilot,pramugari,masinis,sopir,supir,driver,kurir,satpol pp,damkar,pemadam,bumn,pppk,bidan,notaris,hakim agung,presiden,menteri".split(",");

const ISIAN = new Set(
  "formasi lowongan loker kerja pekerjaan jurusan prodi program studi lulusan tamatan alumni fresh graduate baru cpns asn pns instansi jabatan posisi bagian terbuka tersedia dibutuhkan butuh cocok sesuai penempatan jumlah kuota semua list daftar lihat tampilkan kasih tahu tau halo hai kak min mohon bantu sy aq gue gw lu kira nih ga enggak buat untuk tahun 2026 orang paling banyak sedikit ambil kuliah sekolah jenjang pendidikan ipk akreditasi peluang kesempatan".split(" "),
);

const KJ = (s) => NORM(String(s)).replace(/\bdan\b/g, " ").replace(/\s+/g, " ").trim();
const JENJANG = { slta: "SMA/SMK", sma: "SMA", smk: "SMK", d1: "D1", d2: "D2", d3: "D3", d4: "D4", s1: "S1", s2: "S2", s3: "S3", profesi: "Profesi" };
const LV_DATA = { slta: "SLTA", sma: "SLTA", smk: "SLTA", d1: "D1", d2: "D2", d3: "D3", d4: "D4", s1: "S1", s2: "S2", s3: "S3", profesi: "Profesi" };

const TULIS = new Map(); // kunci -> penulisan nama yang rapi
function bacaKamus(raw, map) {
  raw.split(/[,\n]/).map((x) => x.trim()).filter(Boolean).forEach((baris) => {
    const nama = baris.split("=").map((x) => x.trim());
    let e = map.get(KJ(nama[0]));
    if (!e) e = { nama: nama[0], keys: new Set() };
    nama.forEach((n) => TULIS.set(KJ(n), n));
    nama.forEach((n) => {
      const k = KJ(n);
      const lama = map.get(k);
      if (lama && lama !== e) lama.keys.forEach((x) => e.keys.add(x));
      e.keys.add(k);
    });
    e.keys.forEach((k) => map.set(k, e));
  });
}

/* nama jurusan pada satu baris kualifikasi, disamakan bentuknya */
function kunciKualifikasi(teks) {
  const i = teks.indexOf(" "),
    lv = teks.slice(0, i);
  let n = teks.slice(i + 1).replace(/\(.*\)/g, "");
  if (lv === "SLTA") n = n.replace(/^(SMK|SMA|Madrasah Aliyah)\s+/i, "");
  return { lv, k: KJ(n), n: n.trim() };
}

let _J = null;
function indeksJurusan() {
  if (_J) return _J;
  const pt = new Map(), slta = new Map();
  bacaKamus(KAMUS_PT, pt);
  bacaKamus(KAMUS_SLTA, slta);
  // kata yang terlalu umum / nama profesi: dilayani pencarian biasa, bukan sebagai jurusan
  const umum = new Set(["komputer", "keuangan", "dokter", "dokter gigi", "apoteker", "semua jurusan"]);
  const resmi = new Map(); // nama jurusan yang benar-benar ada di dokumen
  DATA.forEach((d) =>
    d.q.forEach((t) => {
      const { lv, k, n } = kunciKualifikasi(t);
      if (k === "semua jurusan") return;
      if (lv !== "SLTA") resmi.set(k, n);
      const m = lv === "SLTA" ? slta : pt;
      if (!m.has(k) && !(m === pt && umum.has(k))) m.set(k, { nama: n, keys: new Set([k]) });
    }),
  );
  umum.forEach((k) => pt.delete(k));
  // singkatan TI / IT mencakup nama-nama jurusan teknologi informasi
  const ti = { nama: "TI (Teknologi Informasi / Informatika)", keys: new Set(["informatika", "teknik informatika", "ilmu informatika", "teknologi informasi"]) };
  pt.set("ti", ti);
  pt.set("it", ti);
  const urut = (m) => [...m.keys()].sort((a, b) => b.length - a.length);
  const jabatan = [...new Set(DATA.flatMap((d) => d.j.replace(/\(.*?\)/g, "").split(" / ").map(KJ)).filter((j) => j.includes(" ")))];
  return (_J = { pt, slta, urutPt: urut(pt), urutSlta: urut(slta), resmi, jabatan });
}

/* Membaca kalimat pencarian.
   Hasil: {jenis:"jurusan"|"luar"|"umum", daftar:[{label, keys}], level:[], sisa:[], koreksi} */
function analisisJurusan(q, kataTopik = []) {
  const J = indeksJurusan();
  const umum = { jenis: "umum", daftar: [], level: [], sisa: [] };
  let s = " " + KJ(q).replace(/\bs\s?3\b|\bdoktor\b/g, "s3").replace(/\bd\s?([12])\b/g, "d$1").replace(/\b(smu|madrasah aliyah)\b/g, "sma").replace(/\b(stm|smea|smkn)\b/g, "smk").replace(/\bsman\b/g, "sma") + " ";
  if (!s.trim()) return umum;
  const luar = DI_LUAR.find((w) => s.includes(" " + w + " "));
  // nama jabatan lengkap (mis. "analis hukum") bukan pencarian jurusan
  if (J.jabatan.some((j) => s.includes(" " + j + " "))) return umum;
  INS.flatMap((x) => x.al).map(KJ).sort((a, b) => b.length - a.length).forEach((a) => {
    s = s.split(" " + a + " ").join(" | ");
  });
  // frasa yang menanyakan syarat, bukan jurusan
  s = s.replace(/ (bahasa inggris wajib|surat keterangan (lulus|kelulusan)|perguruan tinggi|nilai minimal|nilai ambang|passing grade) /g, " | ");
  const level = [...new Set((s.match(/\b(slta|sma|smk|d1|d2|d3|d4|s1|s2|s3|profesi)(?= )/g) || []))];
  const adaSlta = level.some((l) => LV_DATA[l] === "SLTA");
  const hanyaSlta = level.length > 0 && level.every((l) => LV_DATA[l] === "SLTA");
  const kamus = hanyaSlta ? J.slta : J.pt;
  const urut = hanyaSlta ? J.urutSlta : J.urutPt;
  const daftar = [];
  const ambil = (k, m) => {
    const e = m.get(k);
    const nama = k.length > 5 && TULIS.has(k) ? TULIS.get(k) : e.nama;
    if (!daftar.some((x) => x.keys === e.keys)) daftar.push({ nama, keys: e.keys, pos: s.indexOf(" " + k + " ") });
    s = s.split(" " + k + " ").join(" | ");
  };
  urut.forEach((k) => {
    if (s.includes(" " + k + " ")) ambil(k, kamus);
  });
  if (!hanyaSlta && !daftar.length) // jurusan khas SMK diketik tanpa menulis "SMK"
    J.urutSlta.forEach((k) => {
      if (k.length >= 3 && !["komputer", "bahasa"].includes(k) && s.includes(" " + k + " ")) ambil(k, J.slta);
    });
  const buang = new Set([...ISIAN, ...STOP, ...Object.keys(JENJANG)]);
  const topik = kataTopik.map(KJ);
  let r = s;
  topik.sort((a, b) => b.length - a.length).forEach((t) => {
    r = r.split(" " + t + " ").join(" | ");
  });
  // potongan kata yang belum dikenali, dikelompokkan per frasa yang bersambung
  const frasa = r.split("|").map((p) => p.trim().split(" ").filter((w) => w.length > 1 && !buang.has(w)).join(" ")).filter(Boolean);
  if (luar) return { jenis: "luar", daftar: [], level, sisa: [] };
  let koreksi = false;
  if (!daftar.length && frasa.length) {
    const f = frasa[0];
    // salah ketik ringan
    const luas = ["teknik", "teknologi", "komputer", "kesehatan", "keuangan"].includes(f);
    if (f.length >= 6 && !luas) {
      let best = null, bd = f.length > 9 ? 3 : 2;
      urut.forEach((k) => {
        if (Math.abs(k.length - f.length) > 2) return;
        const x = lev(f, k);
        if (x < bd) { bd = x; best = k; }
      });
      if (best) { s = " " + best + " "; ambil(best, kamus); frasa.shift(); koreksi = true; }
    }
    // nama yang jelas berbentuk jurusan tetapi tidak ada di kamus
    const bentuk = /^(teknik|teknologi|pendidikan|ilmu|sastra|rekayasa|desain|manajemen|administrasi|seni|sains|studi|kajian) \S+/;
    const disebut = /\b(jurusan|prodi|program studi|s1|s2|s3|d1|d2|d3|d4|smk) (?!apa|mana)[a-z]/.test(" " + KJ(q) + " ");
    if (!daftar.length && (bentuk.test(f) || (disebut && !J.resmi.has(f) && !["teknik", "komputer", "kesehatan", "keuangan"].includes(f)))) {
      daftar.push({ nama: f.replace(/\b\w/g, (c) => c.toUpperCase()), keys: new Set([f]) });
      frasa.shift();
    }
  }
  if (!daftar.length) return { ...umum, level };
  daftar.sort((a, b) => a.pos - b.pos);
  const lvLabel = level.map((l) => JENJANG[l]).join("/");
  daftar.forEach((x) => (x.label = (lvLabel ? lvLabel + " " : "") + x.nama));
  return { jenis: "jurusan", daftar, level, sisa: frasa, koreksi, adaSlta };
}

/* Mencocokkan satu jurusan dengan kualifikasi resmi tiap jabatan. */
function cocokJurusan(rows, item, level) {
  const mau = new Set(level.map((l) => LV_DATA[l]));
  const punya = (d) => d.q.map(kunciKualifikasi).filter((x) => item.keys.has(x.k));
  let semua = rows.map((d) => ({ d, m: punya(d) })).filter((x) => x.m.length);
  const jenjangAda = [...new Set(semua.flatMap((x) => x.m.map((y) => y.lv)))];
  let hit = semua.filter((x) => !mau.size || x.m.some((y) => mau.has(y.lv)));
  // tanpa menyebut jenjang: jurusan kuliah tidak dicampur dengan jabatan SMA/SMK
  if (!mau.size && jenjangAda.some((l) => l !== "SLTA")) hit = hit.filter((x) => x.m.some((y) => y.lv !== "SLTA"));
  const terbuka = mau.has("SLTA") ? rows.filter((d) => d.q.includes("SLTA Semua Jurusan")) : [];
  return {
    rows: hit.map((x) => x.d).sort((a, b) => b.n - a.n),
    cocok: new Map(hit.map((x) => [x.d, [...new Set(x.m.filter((y) => !mau.size || mau.has(y.lv)).map((y) => (y.lv === "SLTA" ? "" : y.lv + " ") + y.n))]])),
    terbuka,
    jenjangAda,
  };
}

/* Jurusan di dokumen yang namanya mirip, sebagai saran */
function saranJurusan(item) {
  const generik = new Set("teknik teknologi ilmu pendidikan manajemen rekayasa desain studi bahasa sastra administrasi seni sains sistem informasi hukum dan".split(" "));
  const kata = [...item.keys][0].split(" ").filter((w) => w.length > 3 && !generik.has(w));
  if (!kata.length) return [];
  return [...indeksJurusan().resmi].filter(([k]) => !item.keys.has(k) && kata.some((w) => k.split(" ").includes(w))).map((x) => x[1]).slice(0, 6);
}

if (typeof module !== "undefined") module.exports = { analisisJurusan, cocokJurusan, saranJurusan, indeksJurusan };
