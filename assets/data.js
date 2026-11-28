const SSCASN={t:"Daftar di SSCASN (BKN)",u:"https://sscasn.bkn.go.id/"};
const INS=[
{id:"bssn",n:"BSSN (Badan Siber dan Sandi Negara)",s:"BSSN",tot:200,usia:"Maks. 35 tahun",ipk:"SMA/SMK: nilai rapor Matematika & B. Inggris minimal 80 (semester 1-6)",kh:"Disabilitas: 4 formasi. Siap tugas piket 24/7. Terikat dinas minimal 5 tahun.",pdf:"dokumen/BADAN_SIBER_DAN_SANDI_NEGARA.pdf",l:[{t:"Situs CPNS BSSN",u:"https://www.bssn.go.id/cpns-bssn-2026/"}],al:["bssn","badan siber"]},
{id:"ma",n:"Mahkamah Agung",s:"Mahkamah Agung",tot:4430,usia:"Calon Hakim & S1/D3 lain: maks. 35 th. Pengadministrasi/Petugas Pengamanan Sidang (SLTA): maks. 25 th",ipk:"Calon Hakim IPK min. 3,00. Lainnya IPK min. 2,75. SLTA rata-rata ijazah min. 7,0",kh:"Wajib TOEFL/IELTS (kecuali SLTA). Petugas Pengamanan Sidang: tinggi min. pria 165 cm, wanita 158 cm, belum menikah. Mundur setelah lulus: denda Rp15 juta.",pdf:"dokumen/MAHKAMAH_AGUNG.pdf",l:[{t:"Pengumuman MA",u:"https://www.mahkamahagung.go.id/media/15383"},{t:"Situs rekrutmen MA",u:"https://rekrutmen.mahkamahagung.go.id/cpns2026"}],al:["ma","mahkamah","mahkamah agung"]},
{id:"kejaksaan",n:"Kejaksaan RI",s:"Kejaksaan",tot:1660,usia:"Jaksa: maks. 24 th. Lainnya: maks. 35 th. Dokter spesialis: maks. 40 th",ipk:"Formasi umum IPK min. 3,00. Disabilitas & Papua min. 2,75. Cum laude harus akreditasi A/Unggul",kh:"Jaksa wajib belum menikah. Tinggi min. pria 160 cm, wanita 155 cm. Tidak bertato. Wajib TOEFL/IELTS. Tenaga kesehatan wajib punya STR aktif.",pdf:"dokumen/KEJAKSAAN_REPUBLIK_INDONESIA.pdf",l:[{t:"Situs rekrutmen Kejaksaan",u:"https://rekrutmen.kejaksaan.go.id/"}],al:["kejaksaan","kejagung","adhyaksa","kejari","kejati"]},
{id:"kemenkum",n:"Kementerian Hukum",s:"Kemenkum",tot:1297,usia:"S1/S2/D4: maks. 35 th. D3: maks. 30 th. SLTA: maks. 28 th (dihitung 27 Nov 2026)",ipk:"S2/S1/D4/D3 IPK min. 2,75. Kampus/prodi harus terakreditasi",kh:"Formasi khusus: Lulusan Terbaik (cum laude) 26, Disabilitas fisik 26, Orang Asli Papua 26. Foto akun wajib pakaian formal.",pdf:"dokumen/KEMENTERIAN_HUKUM.pdf",l:[{t:"Situs CASN Kemenkum",u:"https://casn.kemenkum.go.id/"}],al:["kemenkum","kementerian hukum","kemenkumham"]},
{id:"bpk",n:"BPK (Badan Pemeriksa Keuangan)",s:"BPK",tot:952,usia:"Maks. 35 tahun",ipk:"IPK min. 3,00. Kampus/prodi terakreditasi",kh:"Pilih regional penempatan (Sumatera, Jawa, Kalimantan, atau Sulawesi-Maluku-Papua-Bali-Nusa Tenggara). Ada tes psikologi & psikiatri yang menggugurkan.",pdf:"dokumen/BADAN_PEMERIKSA_KEUANGAN.pdf",l:[{t:"Situs rekrutmen BPK",u:"https://rekrutmen-asn.bpk.go.id/"}],al:["bpk","badan pemeriksa"]},
{id:"kop",n:"Kementerian Koperasi",s:"Kemenkop",tot:986,usia:"Maks. 35 tahun (dokter spesialis dikecualikan)",ipk:"IPK min. 2,75. Ijazah (bukan surat keterangan lulus), kampus terakreditasi",kh:"Ada formasi lulusan terbaik, disabilitas, Papua. Peserta seleksi KDKMP/KNMP dengan nilai TPK 120 atau lebih dapat tambahan nilai.",pdf:"dokumen/KEMENTERIAN_KOPERASI.pdf",l:[{t:"Pengumuman Kemenkop",u:"https://pengumuman-cpns2026.kop.go.id/"}],al:["kemenkop","kementerian koperasi","kop"]}
];
const HK="S1 Hukum, S1 Ilmu Hukum";
const DJ="D3 Hukum, Adm. Negara, Adm. Publik, Manajemen, Komputer, Kearsipan, Manajemen Informasi & Dokumen";
const IT="S1 Teknologi Informasi, Teknik Informatika, Sistem Informasi, Ilmu Komputer, Informatika";
/* format: instansi|jabatan|jenjang|jurusan|jumlah|catatan */
const F=[
"bssn|Pengadministrasi Perkantoran|SLTA|SMA IPA (atau semua jurusan jika Kurikulum Merdeka), SMK Komputer, Elektronika, Elektro, Informatika, RPL, Audio Video|200|Jakarta, Depok, Bogor, Yogyakarta, Batam",
"ma|Calon Hakim Peradilan Umum|S1|"+HK+"|850",
"ma|Calon Hakim Peradilan Agama|S1|S1 Hukum, Hukum Keluarga Islam, Hukum Ekonomi Syariah, Hukum Tata Negara, Pidana Islam, Perbandingan Mazhab, Jinayah, Siyasah, Muamalah|600",
"ma|Calon Hakim Peradilan Tata Usaha Negara|S1|"+HK+"|150",
"ma|Konselor SDM|S1|S1 Psikologi, Manajemen SDM|45",
"ma|Penata Keprotokolan|S1|S1 Ilmu Komunikasi, Hubungan Internasional, Ilmu Pemerintahan, Adm. Negara, Adm. Publik|120",
"ma|Penata Kelola Sistem dan Teknologi Informasi|S1|"+IT+"|716|Termasuk 84 formasi disabilitas",
"ma|Penelaah Teknis Kebijakan (Hukum)|S1|S1 Hukum, Hukum Keluarga, Hukum Ekonomi Syariah, Hukum Tata Negara, Pidana Islam, dll|510",
"ma|Penelaah Teknis Kebijakan (Akuntansi)|S1|S1 Akuntansi|70",
"ma|Penelaah Teknis Kebijakan (Teknik Sipil)|S1|S1 Teknik Sipil|20",
"ma|Penelaah Teknis Kebijakan (Ekonomi)|S1|S1 Ekonomi, Akuntansi, Manajemen|100",
"ma|Penelaah Teknis Kebijakan (Arsitektur)|S1|S1 Arsitektur|5",
"ma|Pengelola Pengadaan Barang/Jasa|S1|S1 Ekonomi, Akuntansi, Hukum|80",
"ma|Pranata Hubungan Masyarakat|S1|S1 Desain Grafis|3",
"ma|Asesor SDM Aparatur|S1|S1 Psikologi|5",
"ma|Perawat Terampil|D3|D3 Keperawatan|5|Wajib STR aktif",
"ma|Pengelola Penanganan Perkara|D3|"+DJ+"|100",
"ma|Pengolah Data dan Informasi|D3|"+DJ+"|145",
"ma|Pengadministrasi Perkantoran / Petugas Pengamanan Persidangan|SLTA|SLTA sederajat, rata-rata ijazah min. 7,0|906|Pria min. 165 cm, wanita min. 158 cm, belum menikah",
"kejaksaan|Jaksa Ahli Pertama|S1|"+HK+"|600|Tidak ada formasi disabilitas",
"kejaksaan|Sandiman Ahli Pertama|S1|S1 Ilmu Komputer, Informatika, Teknik Informatika, Teknologi Informasi, Sistem Informasi, Sistem Komputer, Teknik Komputer; D4 Keamanan Sistem Informasi, Keamanan Siber, Kriptografi, Teknik Komputer|260|Tidak ada formasi disabilitas",
"kejaksaan|Pranata Komputer Terampil|D3|D3 Teknik Informatika, Sistem Informasi, Teknologi Informasi, Teknik Komputer|520",
"kejaksaan|Dokter (Umum)|Profesi|Profesi Dokter|74|Wajib STR aktif",
"kejaksaan|Dokter Gigi (Umum)|Profesi|Profesi Dokter Gigi|19|Wajib STR aktif",
"kejaksaan|Dokter Spesialis (Anak, Bedah, Rehab Medik, Forensik, Jiwa, Obgyn, Ortopedi, Patologi Klinik, Radiologi, Urologi)|Profesi|Dokter Spesialis sesuai bidang|22|Maks. usia 40 th",
"kejaksaan|Dokter Subspesialis Neurologi|Profesi|Subspesialis Neurologi|2|Maks. usia 40 th",
"kejaksaan|Apoteker|Profesi|Profesi Apoteker|26",
"kejaksaan|Perawat Ahli Pertama|Profesi|Profesi Ners|37",
"kejaksaan|Fisikawan Medis|Profesi|Profesi Fisikawan Medik|1",
"kejaksaan|Psikolog Klinis|Profesi|Profesi Psikologi (Psikologi Klinis)|15",
"kejaksaan|Asisten Apoteker Terampil|D3|D3 Farmasi|22",
"kejaksaan|Perawat Terampil|D3|D3 Keperawatan|40",
"kejaksaan|Pranata Laboratorium Kesehatan|D3|D3 Analis Kesehatan, Teknologi Laboratorium Medis, Analis Farmasi|15",
"kejaksaan|Terapis Gigi dan Mulut|D3|D3 Keperawatan Gigi, Kesehatan Gigi, Terapis Gigi dan Mulut|7",
"kemenkum|Dosen Asisten Ahli|S2|S2 Ilmu Hukum, Hukum|3",
"kemenkum|Widyaiswara Ahli Pertama|S2|S2 Sistem Informasi, Kebijakan Publik, Hukum, Ilmu Politik, Psikologi, Informatika, Ilmu Komputer, Manajemen, Teknik Komputer|32",
"kemenkum|Perancang Peraturan Perundang-undangan|S1|"+HK+"|131",
"kemenkum|Analis Kekayaan Intelektual|S1|S1 Hukum, Teknik Mesin, Teknik Elektro, Ekonomi, Manajemen, Kimia, Biologi, Farmasi, Ilmu Komputer, Informatika, Statistika, Desain, Ilmu Komunikasi, Sastra Inggris, Musik, Seni Murni, dll|134",
"kemenkum|Pemeriksa Merek|S1|"+HK+"|20",
"kemenkum|Pemeriksa Paten|S1|S1 Teknik (Mesin, Industri, Sipil, Material, Geologi, Lingkungan, dll), Biologi, Bioteknologi, Farmasi, Peternakan, Perikanan, Teknologi Pangan, Biokimia|40",
"kemenkum|Pemeriksa Desain Industri|S1|S1 Desain Komunikasi Visual, Seni Rupa, Kriya, Desain Produk|10",
"kemenkum|Analis Hukum|S1|"+HK+"|104",
"kemenkum|Penyuluh Hukum|S1|"+HK+"|81",
"kemenkum|Penerjemah|S1|S1 Bahasa Inggris, Sastra Inggris|3",
"kemenkum|Pranata Komputer Ahli Pertama|S1|D4/S1 Sistem Informasi, Ilmu Komputer, Teknologi Informasi, Teknik Komputer, Informatika|200",
"kemenkum|Penata Kelola Informatika SPBE|S1|D4/S1 Sistem Informasi, Ilmu Komputer, Teknologi Informasi, Teknik Komputer, Informatika|76",
"kemenkum|Penelaah Teknis Kebijakan|S1|D4 Akuntansi Sektor Publik; S1 Hukum, Manajemen, Ekonomi, Ilmu Politik, Pemerintahan, Hubungan Internasional, Ilmu Komunikasi, Akuntansi, Adm. Publik|83",
"kemenkum|Pengolah Data dan Informasi|D3|D3 Administrasi (Perkantoran, Keuangan, Bisnis, Negara, Publik), Manajemen (Perkantoran, Kepegawaian, Keuangan, Informasi), Akuntansi, dll|200",
"kemenkum|Pengadministrasi Perkantoran|SLTA|SMA, SMK, MA, MAK, Paket C|180",
"bpk|Pemeriksa Ahli Pertama|S1|S1 Akuntansi, Hukum, Ekonomi, Ekonomi Pembangunan, Teknik Lingkungan, Manajemen, Sistem Informasi, Teknik Komputer, Teknik Sipil, Teknik Industri; D4 Akuntansi Sektor Publik|570",
"bpk|Analis Hukum|S1|"+HK+"|9",
"bpk|Analis Kebijakan|S1|S1 Kebijakan Publik, Ilmu Sosial Politik, Pemerintahan|10",
"bpk|Analis Kerja Sama|S1|S1 Hubungan Internasional, Ilmu Politik, Ilmu Komunikasi|5",
"bpk|Analis Pengelola Keuangan APBN|S1|S1 Akuntansi, D4 Akuntansi Sektor Publik|9",
"bpk|Pengelola Pengadaan Barang/Jasa|S1|S1 Akuntansi, Hukum; D4 Akuntansi Sektor Publik|7",
"bpk|Perancang Peraturan Perundang-undangan|S1|"+HK+"|2",
"bpk|Pranata Hubungan Masyarakat|S1|S1 Jurnalistik, Ilmu Komunikasi, Komunikasi|18",
"bpk|Pranata Komputer Ahli Pertama|S1|S1 Sistem Informasi, Teknik Komputer|9",
"bpk|Asesor SDM Aparatur|S1|S1 Psikologi|1",
"bpk|Pranata Keuangan APBN|D3|D3 Akuntansi|6",
"bpk|Pranata Komputer Terampil|D3|D3 Teknik Komputer|5",
"bpk|Pengolah Data dan Informasi|D3|D3 Akuntansi, Manajemen, Administrasi Publik, Administrasi Bisnis, Administrasi Negara|299|Termasuk 6 Papua & 20 disabilitas",
"bpk|Pengelola Keprotokolan|D3|D3 Ilmu Komunikasi, Komunikasi|2"
];
const KP=[["Pengawas Koperasi (Ahli Pertama)",586],["Pengolah Data dan Informasi (Pelaksana)",50],["Analis Kebijakan (Ahli Pertama)",48],["Arsiparis (Terampil)",48],["Penelaah Teknis Kebijakan (Pelaksana)",41],["Pranata Komputer (Ahli Pertama)",30],["Pengembang Kewirausahaan (Ahli Pertama)",26],["Arsiparis (Ahli Pertama)",18],["Statistisi (Ahli Pertama)",15],["Penata Laksana Barang (Terampil)",13],["Pranata Komputer (Terampil)",13],["Analis Anggaran (Ahli Pertama)",12],["Analis Hukum (Ahli Pertama)",11],["Analis SDM Aparatur (Ahli Pertama)",9],["Auditor (Ahli Pertama)",9],["Penyuluh Hukum (Ahli Pertama)",9],["Perencana (Ahli Pertama)",8],["Penata Keprotokolan (Pelaksana)",5],["Perancang Peraturan Perundang-undangan (Ahli Pertama)",5],["Pranata Keuangan APBN (Terampil)",4],["Pranata SDM Aparatur (Terampil)",4],["Analis Pengelolaan Keuangan APBN (Ahli Pertama)",3],["Dokter (Ahli Pertama)",2],["Dokter Gigi (Ahli Pertama)",2],["Asesor SDM Aparatur (Ahli Pertama)",2],["Auditor (Terampil)",2],["Penerjemah Bahasa Inggris (Ahli Pertama)",2],["Pengelola Pengadaan Barang/Jasa (Ahli Pertama)",2],["Pranata Hubungan Masyarakat (Ahli Pertama)",2],["Pranata Hubungan Masyarakat (Terampil)",2],["Apoteker (Ahli Pertama)",1],["Terapis Gigi dan Mulut (Ahli Pertama)",1],["Terapis Gigi dan Mulut (Terampil)",1]];
const DATA=F.map(r=>{const a=r.split("|");return{i:a[0],j:a[1],jj:a[2],p:a[3],n:+a[4],c:a[5]||""}})
.concat(KP.map(k=>({i:"kop",j:k[0],jj:"?",p:"Jurusan sesuai jabatan: lihat Lampiran I di dokumen resmi",n:k[1],c:""})));

/* Lampiran sumber: [bagian, halaman PDF]. Dipakai untuk tombol "Sumber" di bawah setiap info. */
const REF={
bssn:{total:[["Lampiran I",13]],formasi:[["Lampiran I",13]],usia:[["Bab IV.1 poin b",2]],ipk:[["Bab IV.1 poin h",3],["Bab VI.1 poin c",5]],kh:[["Bab IV.1 poin m dan n",3]],jadwal:[["Lampiran II",14]],tes:[["Bab VII.2 poin b dan c",7],["Bab VIII poin 6",10]],ambang:[],skd24:[["Bab IV poin 5",4]],daftar:[["Bab V",4],["Bab VI",5]],biaya:[["Bab II poin 6",1],["Bab IX poin 4",10],["Bab IX poin 6",11]],khusus:[["Bab III poin 2",2],["Bab IV poin 2",3],["Bab IV poin 4",4]]},
ma:{total:[["Bab I",1],["Bab II",2]],formasi:[["Bab II",2]],usia:[["Bab IV poin 2",5]],ipk:[["Bab IV poin 11 dan 12",6],["Bab IV poin 13",7]],kh:[["Bab IV poin 10",6],["Bab IV poin 15 dan 16",7],["Bab IV poin 17 dan 18",8],["Bab X poin 8",16]],jadwal:[["Bab IX",14]],tes:[["Bab VI poin 2",11],["Bab VI poin 4",12],["Bab VII",13]],ambang:[],skd24:[["Bab VI poin 3",11]],daftar:[["Bab V.A",8],["Bab V.B",9]],biaya:[["Bab X poin 1 sampai 3",15]],khusus:[["Bab III.B",5],["Bab V.B poin 9 dan 10",11]]},
kejaksaan:{total:[["Bab I (Total 1.660)",3]],formasi:[["Bab I",1]],usia:[["Bab V poin 2",6]],ipk:[["Bab V poin 7",7]],kh:[["Bab V poin 8",9],["Bab V poin 14 dan 15",10],["Bab V poin 18",10]],jadwal:[["Bab IX.A",20]],tes:[["Bab VII.B",14],["Bab VII.C",16],["Bab VIII",19]],ambang:[["Bab VII.B poin 5",15]],skd24:[["Bab VII.B poin 6",15]],daftar:[["Bab VI",11]],biaya:[["Bab X poin 11 dan 12",22]],khusus:[["Bab IV",6],["Bab V poin 16 dan 17",10]]},
kemenkum:{total:[["Bab II",1],["Lampiran, Jumlah Kebutuhan",17]],formasi:[["Lampiran",12]],usia:[["Bab IV.A poin 2",2]],ipk:[["Bab IV.A poin 13",3]],kh:[["Bab III poin 2",2],["Bab V poin 1.b",3]],jadwal:[["Bab VIII",8]],tes:[["Bab VI poin 2 dan 3",6],["Bab VII poin 3 dan 4",8]],ambang:[["Bab VII poin 2.a",8]],skd24:[["Bab IX poin 1",9]],daftar:[["Bab V",3]],biaya:[["Bab IX poin 11 dan 12",11]],khusus:[["Bab III poin 2",2],["Bab IV.B",3],["Bab V poin 2.c sampai 2.e",4]]},
bpk:{total:[["Bagian A",1],["Jumlah Total",2]],formasi:[["Bagian A",1]],usia:[["Bagian C.1 poin b",3]],ipk:[["Bagian C.1 poin n",4]],kh:[["Bagian C.2",4],["Bagian E.1.c",6],["Bagian F",7]],jadwal:[["Bagian E poin 4",7]],tes:[["Bagian E.1.b",5],["Bagian E.1.c dan d",6]],ambang:[["Bagian E.1.b",5]],skd24:[],daftar:[["Bagian D",5]],biaya:[["Bagian G poin 1 dan 3",8]],khusus:[["Bagian B poin 2 sampai 4",3],["Bagian C.2",4]]},
kop:{total:[["Bagian B",2],["Bagian C, Tabel 1",3]],formasi:[["Bagian C, Tabel 1",2]],usia:[["Bagian E.1 poin b",4]],ipk:[["Bagian E.1 poin g dan h",4]],kh:[["Bagian D",3],["Bagian E.2",5],["Bagian I poin 4",7]],jadwal:[["Bagian H",6]],tes:[["Bagian G",6],["Bagian I",7]],ambang:[],skd24:[["Bagian G poin 2.d",6]],daftar:[["Bagian F",5]],biaya:[["Bagian II poin 9 dan 12",8]],khusus:[["Bagian D",3],["Bagian E.2",5]]}
};
