/* Kualifikasi pendidikan per jabatan, disalin dari lampiran dokumen resmi. Kunci: instansi|jabatan.
   Dipakai untuk mencocokkan jurusan yang dicari. Format isi: "JENJANG Nama Jurusan". */
const KUALIFIKASI = {
 "bssn|Pengadministrasi Perkantoran": [
  "SLTA SMA IPA",
  "SLTA Madrasah Aliyah IPA",
  "SLTA SMK Komputer",
  "SLTA SMK Teknik Elektronika Industri",
  "SLTA SMK Teknik Elektronika Komunikasi",
  "SLTA SMK Elektronika",
  "SLTA SMK Elektro",
  "SLTA SMK Teknik Komputer Jaringan",
  "SLTA SMK Rekayasa Perangkat Lunak",
  "SLTA SMK Audio Video",
  "SLTA SMK Teknik Audio Video",
  "SLTA SMK Teknik Informatika",
  "SLTA SMK Teknik Informasi dan Komunikasi"
 ],
 "ma|Calon Hakim Peradilan Umum": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "ma|Calon Hakim Peradilan Tata Usaha Negara": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "ma|Calon Hakim Peradilan Agama": [
  "S1 Hukum",
  "S1 Ilmu Hukum",
  "S1 Hukum Keluarga",
  "S1 Hukum Keluarga (Ahwal Syakhsiyyah)",
  "S1 Hukum Keluarga Islam",
  "S1 Hukum Keluarga Islam (Ahwal Al-Syakhsiyah)",
  "S1 Hukum Ekonomi Islam",
  "S1 Hukum Ekonomi Syariah",
  "S1 Hukum Ekonomi Syariah (Muamalah)",
  "S1 Hukum Ekonomi Syariah (Syariah)",
  "S1 Hukum Tata Negara",
  "S1 Hukum Tata Negara dan Pidana Islam",
  "S1 Hukum Tata Negara Islam (Siyasah)",
  "S1 Pidana Islam",
  "S1 Perbandingan Mazhab",
  "S1 Perbandingan Mazhab dan Hukum",
  "S1 Syariah Perbandingan Mazhab",
  "S1 Hukum Pidana (Jinayah)",
  "S1 Hukum Pidana Islam (Jinayah)",
  "S1 Jinayah",
  "S1 Jinayah Siyasah",
  "S1 Muamalah Jinayah",
  "S1 Siyasah Jinayah",
  "S1 Syar'iyah (Ahwal Syakhsiyah/Jinayah/Siyasah Syar'iyah/Muamalah)"
 ],
 "ma|Penelaah Teknis Kebijakan (Hukum)": [
  "S1 Hukum",
  "S1 Ilmu Hukum",
  "S1 Hukum Keluarga",
  "S1 Hukum Keluarga (Ahwal Syakhsiyyah)",
  "S1 Hukum Keluarga Islam",
  "S1 Hukum Keluarga Islam (Ahwal Al-Syakhsiyah)",
  "S1 Hukum Ekonomi Islam",
  "S1 Hukum Ekonomi Syariah",
  "S1 Hukum Ekonomi Syariah (Muamalah)",
  "S1 Hukum Ekonomi Syariah (Syariah)",
  "S1 Hukum Tata Negara",
  "S1 Hukum Tata Negara dan Pidana Islam",
  "S1 Hukum Tata Negara Islam (Siyasah)",
  "S1 Pidana Islam",
  "S1 Perbandingan Mazhab",
  "S1 Perbandingan Mazhab dan Hukum",
  "S1 Syariah Perbandingan Mazhab",
  "S1 Hukum Pidana (Jinayah)",
  "S1 Hukum Pidana Islam (Jinayah)",
  "S1 Jinayah",
  "S1 Jinayah Siyasah",
  "S1 Muamalah Jinayah",
  "S1 Siyasah Jinayah",
  "S1 Syar'iyah (Ahwal Syakhsiyah/Jinayah/Siyasah Syar'iyah/Muamalah)"
 ],
 "ma|Konselor SDM": [
  "S1 Psikologi",
  "S1 Manajemen SDM"
 ],
 "ma|Penata Keprotokolan": [
  "S1 Ilmu Komunikasi",
  "S1 Hubungan Internasional",
  "S1 Ilmu Pemerintahan",
  "S1 Ilmu Administrasi Negara",
  "S1 Ilmu Administrasi Publik"
 ],
 "ma|Penata Kelola Sistem dan Teknologi Informasi": [
  "S1 Teknologi Informasi",
  "S1 Teknik Informatika",
  "S1 Sistem Informasi",
  "S1 Ilmu Komputer",
  "S1 Komputer",
  "S1 Informatika"
 ],
 "ma|Penelaah Teknis Kebijakan (Akuntansi)": [
  "S1 Akuntansi"
 ],
 "ma|Penelaah Teknis Kebijakan (Teknik Sipil)": [
  "S1 Teknik Sipil"
 ],
 "ma|Penelaah Teknis Kebijakan (Ekonomi)": [
  "S1 Ekonomi",
  "S1 Akuntansi",
  "S1 Manajemen"
 ],
 "ma|Penelaah Teknis Kebijakan (Arsitektur)": [
  "S1 Arsitektur"
 ],
 "ma|Pengelola Pengadaan Barang/Jasa": [
  "S1 Ekonomi",
  "S1 Akuntansi",
  "S1 Hukum"
 ],
 "ma|Pranata Hubungan Masyarakat": [
  "S1 Desain Grafis"
 ],
 "ma|Asesor SDM Aparatur": [
  "S1 Psikologi"
 ],
 "ma|Perawat Terampil": [
  "D3 Keperawatan"
 ],
 "ma|Pengelola Penanganan Perkara": [
  "D3 Hukum",
  "D3 Administrasi Negara",
  "D3 Administrasi Publik",
  "D3 Manajemen",
  "D3 Komputer",
  "D3 Kearsipan",
  "D3 Manajemen Informasi dan Dokumen"
 ],
 "ma|Pengolah Data dan Informasi": [
  "D3 Hukum",
  "D3 Administrasi Negara",
  "D3 Administrasi Publik",
  "D3 Manajemen",
  "D3 Komputer",
  "D3 Kearsipan",
  "D3 Manajemen Informasi dan Dokumen"
 ],
 "ma|Pengadministrasi Perkantoran / Petugas Pengamanan Persidangan": [
  "SLTA Semua Jurusan"
 ],
 "kejaksaan|Jaksa Ahli Pertama": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "kejaksaan|Sandiman Ahli Pertama": [
  "S1 Ilmu Komputer",
  "S1 Informatika",
  "S1 Teknik Informatika",
  "S1 Teknologi Informasi",
  "S1 Sistem Informasi",
  "S1 Sistem Komputer",
  "S1 Teknik Komputer",
  "D4 Keamanan Sistem Informasi",
  "D4 Rekayasa Keamanan Siber",
  "D4 Rekayasa Kriptografi",
  "D4 Rekayasa Perangkat Keras Kriptografi",
  "D4 Teknik Komputer",
  "D4 Teknik Komputer dan Jaringan"
 ],
 "kejaksaan|Pranata Komputer Terampil": [
  "D3 Teknik Informatika",
  "D3 Sistem Informasi",
  "D3 Teknologi Informasi",
  "D3 Teknik Komputer"
 ],
 "kejaksaan|Dokter (Umum)": [
  "Profesi Dokter"
 ],
 "kejaksaan|Dokter Gigi (Umum)": [
  "Profesi Dokter Gigi"
 ],
 "kejaksaan|Dokter Spesialis (Anak, Bedah, Rehab Medik, Forensik, Jiwa, Obgyn, Ortopedi, Patologi Klinik, Radiologi, Urologi)": [
  "Profesi Dokter Spesialis Anak",
  "Profesi Dokter Spesialis Bedah",
  "Profesi Dokter Spesialis Kedokteran Fisik dan Rehabilitasi",
  "Profesi Dokter Spesialis Kedokteran Forensik dan Medikolegal",
  "Profesi Dokter Spesialis Kedokteran Jiwa atau Psikiatri",
  "Profesi Dokter Spesialis Obstetri dan Ginekologi",
  "Profesi Dokter Spesialis Orthopaedi dan Traumatologi",
  "Profesi Dokter Spesialis Patologi Klinik",
  "Profesi Dokter Spesialis Radiologi",
  "Profesi Dokter Spesialis Urologi"
 ],
 "kejaksaan|Dokter Subspesialis Neurologi": [
  "Profesi Dokter Subspesialis Neurologi"
 ],
 "kejaksaan|Apoteker": [
  "Profesi Apoteker"
 ],
 "kejaksaan|Perawat Ahli Pertama": [
  "Profesi Ners"
 ],
 "kejaksaan|Fisikawan Medis": [
  "Profesi Fisikawan Medik"
 ],
 "kejaksaan|Psikolog Klinis": [
  "Profesi Psikologi Klinis"
 ],
 "kejaksaan|Asisten Apoteker Terampil": [
  "D3 Farmasi"
 ],
 "kejaksaan|Perawat Terampil": [
  "D3 Keperawatan"
 ],
 "kejaksaan|Pranata Laboratorium Kesehatan": [
  "D3 Analis Kesehatan",
  "D3 Teknologi Laboratorium Medis",
  "D3 Analis Farmasi",
  "D3 Analis Farmasi dan Makanan"
 ],
 "kejaksaan|Terapis Gigi dan Mulut": [
  "D3 Keperawatan Gigi",
  "D3 Kesehatan Gigi",
  "D3 Kesehatan Gigi dan Mulut",
  "D3 Terapis Gigi dan Mulut"
 ],
 "kemenkum|Dosen Asisten Ahli": [
  "S2 Ilmu Hukum",
  "S2 Hukum"
 ],
 "kemenkum|Widyaiswara Ahli Pertama": [
  "S2 Sistem Informasi",
  "S2 Kebijakan Publik",
  "S2 Hukum",
  "S2 Ilmu Politik",
  "S2 Psikologi",
  "S2 Ilmu Informatika",
  "S2 Sistem Informasi Manajemen",
  "S2 Ilmu Komputer",
  "S2 Teknologi Informasi",
  "S2 Ilmu Manajemen",
  "S2 Teknik Komputer"
 ],
 "kemenkum|Perancang Peraturan Perundang-undangan": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "kemenkum|Pemeriksa Merek": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "kemenkum|Analis Hukum": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "kemenkum|Penyuluh Hukum": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "kemenkum|Analis Kekayaan Intelektual": [
  "S1 Hukum",
  "S1 Teknik Mesin",
  "S1 Ekonomi Pembangunan",
  "S1 Manajemen",
  "S1 Teknik Elektro",
  "S1 Kimia",
  "S1 Ekonomi",
  "S1 Desain Produk Industri",
  "S1 Desain Komunikasi Visual",
  "S1 Ilmu Komunikasi",
  "S1 Biologi",
  "S1 Musik",
  "S1 Sains Komunikasi",
  "S1 Seni Murni",
  "S1 Farmasi",
  "S1 Ilmu Komputer",
  "S1 Bahasa Inggris",
  "S1 Ilmu Informatika",
  "S1 Sastra Inggris",
  "S1 Statistika"
 ],
 "kemenkum|Pemeriksa Paten": [
  "S1 Teknik Mesin",
  "S1 Teknik Industri",
  "S1 Teknik Sipil",
  "S1 Teknik Biomedis",
  "S1 Biologi",
  "S1 Teknik Material",
  "S1 Teknik Pertambangan",
  "S1 Bioteknologi",
  "S1 Teknik Dirgantara",
  "S1 Farmasi",
  "S1 Teknik Perminyakan",
  "S1 Bioinformatika",
  "S1 Peternakan",
  "S1 Teknologi Pertanian",
  "S1 Teknologi Pangan",
  "S1 Teknik Metalurgi",
  "S1 Teknik Metalurgi dan Material",
  "S1 Teknik Tekstil",
  "S1 Teknik Geologi",
  "S1 Teknik Sistem Perkapalan",
  "S1 Biomedik",
  "S1 Teknik Nuklir",
  "S1 Teknik Lingkungan",
  "S1 Teknik Energi Terbarukan",
  "S1 Teknik Bioproses",
  "S1 Teknik Kelautan",
  "S1 Perikanan",
  "S1 Teknik Perkapalan",
  "S1 Teknik Pertanian",
  "S1 Biokimia"
 ],
 "kemenkum|Pemeriksa Desain Industri": [
  "S1 Desain Komunikasi Visual",
  "S1 Seni Rupa",
  "S1 Kriya",
  "S1 Desain Produk",
  "S1 Seni Kriya",
  "S1 Seni Rupa Murni"
 ],
 "kemenkum|Penerjemah": [
  "S1 Bahasa Inggris",
  "S1 Sastra Inggris",
  "S1 Bahasa dan Kebudayaan Inggris"
 ],
 "kemenkum|Pranata Komputer Ahli Pertama": [
  "D4 Sistem Informasi",
  "D4 Ilmu Komputer",
  "D4 Teknologi Informasi",
  "D4 Teknik Komputer",
  "D4 Teknik Informatika",
  "D4 Ilmu Informatika",
  "D4 Teknik Komputer dan Informatika",
  "S1 Teknologi Informasi",
  "S1 Teknik Informatika",
  "S1 Ilmu Komputer",
  "S1 Informatika",
  "S1 Teknik Komputer",
  "S1 Ilmu Informatika",
  "S1 Sistem Informasi"
 ],
 "kemenkum|Penata Kelola Informatika SPBE": [
  "D4 Sistem Informasi",
  "D4 Ilmu Informatika",
  "D4 Ilmu Komputer",
  "D4 Teknologi Informasi",
  "D4 Teknik Komputer",
  "D4 Teknik Informatika",
  "S1 Teknologi Informasi",
  "S1 Teknik Informatika",
  "S1 Ilmu Komputer",
  "S1 Teknik Komputer",
  "S1 Ilmu Informatika",
  "S1 Sistem Informasi"
 ],
 "kemenkum|Penelaah Teknis Kebijakan": [
  "D4 Akuntansi Sektor Publik",
  "S1 Hukum",
  "S1 Manajemen",
  "S1 Ekonomi",
  "S1 Ilmu Politik",
  "S1 Ilmu Pemerintahan",
  "S1 Hubungan Internasional",
  "S1 Ilmu Komunikasi",
  "S1 Akuntansi",
  "S1 Administrasi Publik"
 ],
 "kemenkum|Pengolah Data dan Informasi": [
  "D3 Administrasi Tata Perkantoran",
  "D3 Administrasi Keuangan",
  "D3 Manajemen Perkantoran",
  "D3 Manajemen Kepegawaian",
  "D3 Administrasi Perkantoran",
  "D3 Administrasi Bisnis",
  "D3 Administrasi Negara",
  "D3 Administrasi Publik",
  "D3 Administrasi",
  "D3 Administrasi Niaga",
  "D3 Administrasi Pemerintahan",
  "D3 Akuntansi",
  "D3 Manajemen Sistem Informasi",
  "D3 Administrasi Pembangunan",
  "D3 Manajemen Akuntansi",
  "D3 Manajemen Bisnis",
  "D3 Manajemen Keuangan",
  "D3 Manajemen Informasi",
  "D3 Keuangan",
  "D3 Administrasi Kesekretariatan",
  "D3 Manajemen Teknik Informatika"
 ],
 "kemenkum|Pengadministrasi Perkantoran": [
  "SLTA Semua Jurusan"
 ],
 "bpk|Pemeriksa Ahli Pertama": [
  "D4 Akuntansi Sektor Publik",
  "S1 Akuntansi",
  "S1 Hukum",
  "S1 Ilmu Hukum",
  "S1 Ilmu Ekonomi",
  "S1 Ekonomi Pembangunan",
  "S1 Teknik Lingkungan",
  "S1 Manajemen",
  "S1 Sistem Informasi",
  "S1 Teknik Komputer",
  "S1 Teknik Sipil",
  "S1 Teknik Industri"
 ],
 "bpk|Analis Hukum": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "bpk|Perancang Peraturan Perundang-undangan": [
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "bpk|Analis Kebijakan": [
  "S1 Ilmu Kebijakan Publik",
  "S1 Ilmu Sosial Politik",
  "S1 Ilmu Pemerintahan",
  "S1 Pemerintahan"
 ],
 "bpk|Analis Kerja Sama": [
  "S1 Hubungan Internasional",
  "S1 Ilmu Politik",
  "S1 Ilmu Komunikasi"
 ],
 "bpk|Analis Pengelola Keuangan APBN": [
  "S1 Akuntansi",
  "D4 Akuntansi Sektor Publik"
 ],
 "bpk|Pengelola Pengadaan Barang/Jasa": [
  "S1 Akuntansi",
  "D4 Akuntansi Sektor Publik",
  "S1 Hukum",
  "S1 Ilmu Hukum"
 ],
 "bpk|Pranata Hubungan Masyarakat": [
  "S1 Jurnalistik",
  "S1 Ilmu Komunikasi",
  "S1 Komunikasi"
 ],
 "bpk|Pranata Komputer Ahli Pertama": [
  "S1 Sistem Informasi",
  "S1 Teknik Komputer"
 ],
 "bpk|Asesor SDM Aparatur": [
  "S1 Psikologi"
 ],
 "bpk|Pranata Keuangan APBN": [
  "D3 Akuntansi"
 ],
 "bpk|Pranata Komputer Terampil": [
  "D3 Teknik Komputer"
 ],
 "bpk|Pengolah Data dan Informasi": [
  "D3 Akuntansi",
  "D3 Akuntansi Sektor Publik",
  "D3 Manajemen",
  "D3 Administrasi Publik",
  "D3 Administrasi Bisnis",
  "D3 Administrasi Negara"
 ],
 "bpk|Pengelola Keprotokolan": [
  "D3 Ilmu Komunikasi",
  "D3 Komunikasi"
 ],
 "kop|Analis Anggaran (Ahli Pertama)": [
  "S1 Ekonomi",
  "S1 Akuntansi",
  "S1 Manajemen Keuangan",
  "S1 Administrasi",
  "S1 Ekonomi Syariah"
 ],
 "kop|Analis Hukum (Ahli Pertama)": [
  "S1 Hukum",
  "S1 Ilmu Hukum",
  "S1 Hukum Ekonomi Syariah",
  "S1 Hukum Publik"
 ],
 "kop|Analis Kebijakan (Ahli Pertama)": [
  "S1 Administrasi",
  "S1 Akuntansi",
  "S1 Bisnis",
  "S1 Ekonomi",
  "S1 Manajemen",
  "S1 Ekonomi Pembangunan",
  "D4 Akuntansi Keuangan Publik",
  "D4 Manajemen dan Kebijakan Publik"
 ],
 "kop|Analis Pengelolaan Keuangan APBN (Ahli Pertama)": [
  "D4 Akuntansi Perpajakan",
  "S1 Ekonomi, Keuangan, dan Perbankan",
  "S1 Manajemen Pajak",
  "D4 Keuangan Publik",
  "S1 Ekonomi Syariah",
  "S1 Akuntansi",
  "S1 Manajemen"
 ],
 "kop|Analis SDM Aparatur (Ahli Pertama)": [
  "S1 Manajemen dan Kebijakan Publik",
  "S1 Manajemen Pemerintahan",
  "S1 Administrasi Negara",
  "D4 Manajemen Sumber Daya Manusia Aparatur",
  "S1 Manajemen Sumber Daya Manusia",
  "S1 Psikologi",
  "S1 Ekonomi Pembangunan",
  "S1 Manajemen Informatika"
 ],
 "kop|Apoteker (Ahli Pertama)": [
  "Profesi Apoteker"
 ],
 "kop|Arsiparis (Ahli Pertama)": [
  "D4 Administrasi Negara",
  "D4 Kearsipan",
  "S1 Administrasi Publik",
  "S1 Ekonomi",
  "S1 Ilmu Administrasi Negara",
  "S1 Kearsipan",
  "S1 Pendidikan Ekonomi"
 ],
 "kop|Arsiparis (Terampil)": [
  "D3 Administrasi Negara",
  "D3 Administrasi Publik",
  "D3 Teknologi Informasi",
  "D3 Teknologi Komputer",
  "D3 Perpustakaan",
  "D3 Bahasa Inggris",
  "D3 Sekretaris"
 ],
 "kop|Asesor SDM Aparatur (Ahli Pertama)": [
  "D4 Manajemen Sumber Daya Manusia Sektor Publik",
  "D4 Studi Kebijakan Publik",
  "S1 Administrasi Publik",
  "S1 Ilmu Pemerintahan",
  "S1 Administrasi Negara",
  "S1 Psikologi",
  "S1 Manajemen Sumber Daya Manusia"
 ],
 "kop|Auditor (Ahli Pertama)": [
  "D4 Administrasi Pajak",
  "D4 Akuntansi",
  "S1 Teknik Sipil",
  "S1 Manajemen",
  "S1 Administrasi Negara",
  "S1 Administrasi Pajak",
  "S1 Ekonomi Pembangunan",
  "S1 Administrasi Publik",
  "S1 Hukum"
 ],
 "kop|Auditor (Terampil)": [
  "D3 Administrasi",
  "D3 Administrasi Bisnis",
  "D3 Administrasi Pajak",
  "D3 Administrasi Perpajakan"
 ],
 "kop|Dokter (Ahli Pertama)": [
  "Profesi Dokter",
  "Profesi Pendidikan Dokter"
 ],
 "kop|Dokter Gigi (Ahli Pertama)": [
  "Profesi Dokter Gigi"
 ],
 "kop|Penata Keprotokolan (Pelaksana)": [
  "D4 Administrasi Negara",
  "D4 Komunikasi Massa",
  "S1 Administrasi Negara",
  "S1 Administrasi Publik",
  "S1 Hubungan Internasional",
  "S1 Ilmu Komunikasi"
 ],
 "kop|Penata Laksana Barang (Terampil)": [
  "D3 Administrasi Publik",
  "D3 Akuntansi",
  "D3 Manajemen",
  "D3 Sistem Informasi Akuntansi",
  "D3 Teknologi Komputer",
  "D3 Teknik Ekonomi Konstruksi"
 ],
 "kop|Penelaah Teknis Kebijakan (Pelaksana)": [
  "S1 Manajemen",
  "S1 Teknik Informatika",
  "S1 Ekonomi",
  "S1 Ekonomi Pembangunan",
  "S1 Pendidikan Ekonomi"
 ],
 "kop|Penerjemah Bahasa Inggris (Ahli Pertama)": [
  "D4 Bahasa Inggris untuk Komunikasi Bisnis dan Profesional",
  "S1 Bahasa Inggris",
  "S1 Sastra Inggris",
  "S1 Pendidikan Sastra Inggris",
  "S1 Bahasa dan Kebudayaan Inggris",
  "S1 Pendidikan Bahasa Inggris"
 ],
 "kop|Pengawas Koperasi (Ahli Pertama)": [
  "D4 Akuntansi Bisnis Digital",
  "D4 Akuntansi Lembaga Keuangan Syariah",
  "D4 Analisis Keuangan",
  "D4 Perbankan dan Keuangan Digital",
  "S1 Administrasi Bisnis",
  "S1 Akuntansi",
  "S1 Ekonomi",
  "S1 Ekonomi Koperasi",
  "S1 Ekonomi Pembangunan",
  "S1 Ekonomi Syariah",
  "S1 Hukum",
  "S1 Manajemen",
  "S1 Pendidikan Koperasi",
  "D4 Akuntansi Sektor Publik",
  "S1 Administrasi Publik",
  "S1 Akuntansi Syariah",
  "S1 Ekonomi dan Keuangan Syariah",
  "S1 Ekonomi Manajemen",
  "S1 Ilmu Ekonomi",
  "S1 Ilmu Hukum",
  "S1 Manajemen Keuangan",
  "S1 Perbankan Syariah"
 ],
 "kop|Pengelola Pengadaan Barang/Jasa (Ahli Pertama)": [
  "S1 Teknik Sipil",
  "S1 Hukum",
  "S1 Akuntansi",
  "S1 Administrasi Negara",
  "S1 Administrasi Pemerintahan",
  "S1 Teknik Arsitektur",
  "S1 Administrasi Umum"
 ],
 "kop|Pengembang Kewirausahaan (Ahli Pertama)": [
  "D4 Akuntansi Perpajakan",
  "S1 Akuntansi",
  "S1 Ekonomi",
  "S1 Manajemen",
  "S1 Pendidikan Informatika",
  "S1 Peternakan",
  "S1 Agribisnis",
  "S1 Ekonomi Koperasi",
  "S1 Ilmu Ekonomi",
  "S1 Pendidikan Ekonomi",
  "S1 Pendidikan Koperasi",
  "S1 Perikanan",
  "S1 Manajemen Agribisnis",
  "S1 Ilmu Komunikasi"
 ],
 "kop|Pengolah Data dan Informasi (Pelaksana)": [
  "D3 Manajemen Informatika",
  "D3 Sistem Informasi",
  "D3 Matematika",
  "D3 Statistika",
  "D3 Akuntansi",
  "D3 Teknik Informatika",
  "D3 Teknik Informasi",
  "D3 Administrasi Bisnis",
  "D3 Manajemen Perkantoran",
  "D3 Teknologi Informasi",
  "D3 Sistem Informasi Akuntansi",
  "D3 Teknik Informasi Komunikasi",
  "D3 Sistem Informatika",
  "D3 Administrasi Kearsipan",
  "D3 Administrasi Kesekretariatan",
  "D3 Teknik Komputer",
  "D3 Teknik Elektro",
  "D3 Teknik Mesin"
 ],
 "kop|Penyuluh Hukum (Ahli Pertama)": [
  "S1 Hukum",
  "S1 Ilmu Hukum",
  "S1 Hukum Ekonomi Syariah"
 ],
 "kop|Perancang Peraturan Perundang-undangan (Ahli Pertama)": [
  "S1 Hukum",
  "S1 Ilmu Hukum",
  "S1 Hukum Ekonomi Syariah"
 ],
 "kop|Perencana (Ahli Pertama)": [
  "S1 Akuntansi",
  "S1 Bisnis",
  "S1 Ekonomi",
  "S1 Manajemen",
  "S1 Statistik",
  "S1 Ekonomi Pembangunan"
 ],
 "kop|Pranata Hubungan Masyarakat (Ahli Pertama)": [
  "S1 Teknologi Pendidikan",
  "S1 Teknik Telekomunikasi",
  "S1 Teknik Sipil",
  "S1 Teknik Mesin",
  "S1 Teknik Lingkungan",
  "S1 Teknik Industri",
  "S1 Teknik Elektro",
  "S1 Studi Perbandingan Agama",
  "S1 Statistika",
  "S1 Sosiologi",
  "S1 Sistem Informasi",
  "S1 Sistem dan Teknologi Informasi",
  "S1 Sejarah",
  "S1 Rekayasa Telekomunikasi",
  "S1 Rekayasa Sistem Komputer",
  "S1 Rekayasa Pertanian",
  "S1 Rekayasa Perangkat Lunak",
  "S1 Rekayasa Komputer",
  "S1 Manajemen Komunikasi",
  "D4 Hubungan Masyarakat",
  "D4 Desain Komunikasi Visual",
  "D4 Desain Grafis",
  "D4 Manajemen Informasi dan Komunikasi",
  "S1 Komunikasi dan Pengembangan Masyarakat",
  "S1 Ilmu Komunikasi",
  "S1 Jurnalistik",
  "D4 Telekomunikasi",
  "S1 Hubungan Internasional",
  "S1 Manajemen Informatika",
  "S1 Broadcasting"
 ],
 "kop|Pranata Hubungan Masyarakat (Terampil)": [
  "D3 Hubungan Masyarakat",
  "D3 Jurnalistik",
  "D3 Penyiaran",
  "D3 Periklanan",
  "D3 Administrasi Publik",
  "D3 Ilmu Komunikasi"
 ],
 "kop|Pranata Keuangan APBN (Terampil)": [
  "D3 Administrasi Bisnis",
  "D3 Administrasi Publik",
  "D3 Akuntansi",
  "D3 Manajemen",
  "D3 Manajemen Aset",
  "D3 Manajemen Keuangan",
  "D3 Manajemen Pajak"
 ],
 "kop|Pranata Komputer (Ahli Pertama)": [
  "S1 Ilmu Komputer",
  "S1 Ilmu Informatika",
  "S1 Sistem Informasi",
  "S1 Teknik Informatika",
  "S1 Rekayasa Perangkat Lunak"
 ],
 "kop|Pranata Komputer (Terampil)": [
  "D3 Manajemen Informatika",
  "D3 Teknik Informatika",
  "D3 Teknik Komputer",
  "D3 Sistem Informasi",
  "D3 Teknologi Informasi",
  "D3 Ilmu Komputer",
  "D3 Komputerisasi Akuntansi"
 ],
 "kop|Pranata SDM Aparatur (Terampil)": [
  "D3 Administrasi Publik",
  "D3 Administrasi Negara",
  "D3 Manajemen Perkantoran",
  "D3 Manajemen Sumber Daya Manusia"
 ],
 "kop|Statistisi (Ahli Pertama)": [
  "S1 Statistika",
  "D4 Statistika",
  "S1 Matematika",
  "S1 Sains Data",
  "S1 Sains Data Spasial",
  "S1 Statistika Terapan"
 ],
 "kop|Terapis Gigi dan Mulut (Ahli Pertama)": [
  "D4 Keperawatan Gigi",
  "D4 Kesehatan Gigi",
  "D4 Terapi Gigi",
  "D4 Terapis Gigi dan Mulut"
 ],
 "kop|Terapis Gigi dan Mulut (Terampil)": [
  "D3 Keperawatan Gigi",
  "D3 Kesehatan Gigi",
  "D3 Terapis Gigi dan Mulut",
  "D3 Kesehatan Gigi dan Mulut"
 ]
};
const KOP_HLM = {
 "Analis Anggaran (Ahli Pertama)": 9,
 "Analis Hukum (Ahli Pertama)": 9,
 "Analis Kebijakan (Ahli Pertama)": 10,
 "Analis Pengelolaan Keuangan APBN (Ahli Pertama)": 13,
 "Analis SDM Aparatur (Ahli Pertama)": 13,
 "Apoteker (Ahli Pertama)": 14,
 "Arsiparis (Ahli Pertama)": 14,
 "Arsiparis (Terampil)": 17,
 "Asesor SDM Aparatur (Ahli Pertama)": 21,
 "Auditor (Ahli Pertama)": 21,
 "Auditor (Terampil)": 21,
 "Dokter (Ahli Pertama)": 21,
 "Dokter Gigi (Ahli Pertama)": 21,
 "Penata Keprotokolan (Pelaksana)": 21,
 "Penata Laksana Barang (Terampil)": 22,
 "Penelaah Teknis Kebijakan (Pelaksana)": 22,
 "Penerjemah Bahasa Inggris (Ahli Pertama)": 25,
 "Pengawas Koperasi (Ahli Pertama)": 26,
 "Pengelola Pengadaan Barang/Jasa (Ahli Pertama)": 37,
 "Pengembang Kewirausahaan (Ahli Pertama)": 37,
 "Pengolah Data dan Informasi (Pelaksana)": 39,
 "Penyuluh Hukum (Ahli Pertama)": 44,
 "Perancang Peraturan Perundang-undangan (Ahli Pertama)": 44,
 "Perencana (Ahli Pertama)": 45,
 "Pranata Hubungan Masyarakat (Ahli Pertama)": 45,
 "Pranata Hubungan Masyarakat (Terampil)": 46,
 "Pranata Keuangan APBN (Terampil)": 46,
 "Pranata Komputer (Ahli Pertama)": 47,
 "Pranata Komputer (Terampil)": 49,
 "Pranata SDM Aparatur (Terampil)": 51,
 "Statistisi (Ahli Pertama)": 52,
 "Terapis Gigi dan Mulut (Ahli Pertama)": 53,
 "Terapis Gigi dan Mulut (Terampil)": 53
};
DATA.forEach((d) => {
  const q = KUALIFIKASI[d.i + "|" + d.j] || [];
  d.q = q;
  d.lv = [...new Set(q.map((x) => x.split(" ")[0]))];
  if (d.i === "kop") {
    d.jj = d.lv.includes("S1") ? "S1" : d.lv[0] || "?";
    d.hlm = KOP_HLM[d.j];
  }
  // daftar jurusan lengkap untuk ditampilkan (BSSN tetap memakai keterangan asli)
  if (d.i !== "bssn" && q.length && q[0] !== "SLTA Semua Jurusan") d.p = q.join(", ");
});
if (typeof module !== "undefined") module.exports = { KUALIFIKASI };
