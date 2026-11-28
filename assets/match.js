/* Pencocokan pencarian: sinonim, normalisasi jenjang, toleransi salah ketik. Format: kata pemicu | istilah di data */
const SYNRAW = `ti,it,informatika,komputer,ilmu komputer,teknologi informasi,sistem informasi,rpl,software,programmer,koding,coding,web,jaringan,network,cyber,siber,sandi,kriptografi,keamanan informasi,sistem komputer,pranata komputer,tkj,teknik komputer,data science|informatika,komputer,teknologi informasi,sistem informasi,siber,sandi,kriptografi,keamanan sistem informasi,jaringan
akuntansi,akuntan,keuangan,audit,auditor,pajak,bendahara,anggaran,apbn,pemeriksa,pemeriksaan,finance|akuntansi,keuangan,auditor,pemeriksa,anggaran,apbn
hukum,ilmu hukum,sarjana hukum,legal,peraturan,perundang-undangan,perundangan,perancang,lawyer,pengacara|hukum,perancang peraturan
hakim,calon hakim,pengadilan,peradilan,sidang,persidangan|hakim,peradilan,persidangan
jaksa,penuntut,penuntutan|jaksa ahli
kesehatan,medis,rumah sakit,rs,klinik,tenaga kesehatan,nakes|dokter,perawat,apoteker,farmasi,gigi,laboratorium,kesehatan,psikolog,fisikawan
dokter,kedokteran,dokter umum,dokter spesialis,spesialis|dokter
terapis gigi,perawat gigi|terapis gigi
dokter gigi,drg,kedokteran gigi|gigi
perawat,ners,keperawatan,nurse,nursing|perawat,keperawatan,ners
apoteker,farmasi,apotek,asisten apoteker|apoteker,farmasi
laboratorium,lab,analis kesehatan,atlm,teknologi laboratorium|laboratorium,analis kesehatan
psikologi,psikolog,konselor,asesor,psikotes|psikologi,psikolog,konselor,asesor
manajemen,management,bisnis,sdm,hrd,manajer|manajemen,sdm,bisnis
administrasi,admin,adm,perkantoran,sekretaris,tata usaha,staf,staff,operator,pegawai kantor|administrasi,perkantoran,pengadministrasi,pengolah data,kesekretariatan
arsip,kearsipan,arsiparis|arsip,kearsipan,arsiparis
ekonomi,ilmu ekonomi,ekonomi pembangunan|ekonomi
sipil,teknik sipil,konstruksi,bangunan,infrastruktur|teknik sipil
arsitek,arsitektur|arsitektur
komunikasi,humas,hubungan masyarakat,jurnalis,jurnalistik,pr,media|komunikasi,hubungan masyarakat,jurnalistik
inggris,bahasa inggris,penerjemah,translator,sastra inggris,english|inggris,penerjemah
desain,dkv,grafis,desain grafis,seni,kriya,ilustrasi,desainer|desain,seni,kriya
statistik,statistika,statistisi|statistik,statistisi
koperasi,umkm,kewirausahaan,wirausaha,usaha kecil|koperasi,kewirausahaan
pertanian,peternakan,perikanan,pangan,agro,agribisnis|pertanian,peternakan,perikanan,pangan
lingkungan,biologi,kimia,fisika,sains,bioteknologi|lingkungan,biologi,kimia,biokimia,bioteknologi
teknik,insinyur,engineer|teknik
mesin,teknik mesin,elektro,teknik elektro,listrik,elektronika,industri,teknik industri|mesin,elektro,elektronika,industri
pemerintahan,ilmu pemerintahan,politik,ilmu politik,kebijakan,kebijakan publik,administrasi publik,administrasi negara,publik,sospol|pemerintahan,politik,kebijakan,administrasi publik,administrasi negara
hubungan internasional,diplomat,internasional|hubungan internasional
protokol,keprotokolan,protokoler|keprotokolan
pengadaan,barang jasa,pbj,lelang,procurement|pengadaan
dosen,pengajar,widyaiswara,guru,pelatih,diklat,mengajar|dosen,widyaiswara
paten,merek,hki,kekayaan intelektual,hak cipta,desain industri|paten,merek,kekayaan intelektual,desain industri
smk,sma,slta,sederajat,madrasah,paket c,ijazah sma,lulusan sma,lulusan smk,tamatan sma,lulusan sekolah|slta,sma,smk
satpam,pengamanan,keamanan,petugas pengamanan|pengamanan
pengawas,pengawas koperasi|pengawas
diploma,d3|d3
d4|d4
s1|s1
s2|s2
profesi,profesi dokter|profesi`;
const SYNS = SYNRAW.split("\n").map((l) => {
  const [a, b] = l.split("|");
  return { t: a.split(","), h: b.split(",") };
});
const STOP = new Set(
  "yang di ke dan atau untuk dari saya aku mau ingin pengen cari mencari apa saja ada nya dong ya tolong info tentang lowongan formasi cpns jurusan prodi program studi yg dgn buat ilmu studi bidang sebagai menjadi jadi bisa apakah adakah berapa dimana bagaimana gimana kalau kalo lulusan lulus gak nggak tidak masuk apa aja yang kuliah kampus univ universitas sudah udah lagi dengan pada itu ini kah sih deh kok pakai dipakai belum keluar terbit surat keterangan wisuda diwisuda sidang yudisium sementara punya".split(
    " ",
  ),
);
function NORM(q) {
  return q
    .toLowerCase()
    .replace(
      /\bsarjana terapan\b|\bd[\s.-]?(4|iv)\b|\bdiploma\s*(4|iv|empat)\b/g,
      "d4",
    )
    .replace(/\bs[\s.-]?1\b|\bstrata\s*(1|satu)\b|\bsarjana\b/g, "s1")
    .replace(
      /\bs[\s.-]?2\b|\bstrata\s*(2|dua)\b|\bmagister\b|\bmaster\b|\bpascasarjana\b/g,
      "s2",
    )
    .replace(/\bd[\s.-]?(3|iii)\b|\bdiploma\s*(3|iii|tiga)\b/g, "d3")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
const PEMICU = SYNS.flatMap((g) => g.t.map((t) => [t, g])).sort(
  (a, b) => b[0].length - a[0].length,
);
/* ubah kalimat menjadi daftar grup istilah; satu grup = satu maksud (cocok jika salah satu istilah ada) */
function groupsOf(q) {
  let s = " " + NORM(q) + " ",
    out = [];
  PEMICU.forEach(([t, g]) => {
    const k = " " + t + " ";
    if (s.includes(k)) {
      const terms = g.h.slice();
      if (t.length > 3 && !terms.includes(t) && !g.h.some((x) => x.includes(t)))
        terms.push(t);
      out.push([t, ...terms]);
      s = s.split(k).join(" ");
    }
  });
  s.trim()
    .split(" ")
    .filter((w) => w.length > 1 && !STOP.has(w))
    .forEach((w) => out.push([w]));
  const seen = new Set();
  return out.filter((g) => {
    const k = g[0];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function groupOfTerm(w) {
  w = NORM(String(w));
  const g = SYNS.find((x) => x.t.includes(w));
  return g ? [w, ...g.h] : [w];
}
function lev(a, b) {
  const m = a.length,
    n = b.length,
    d = [];
  for (let i = 0; i <= m; i++) {
    d[i] = [i];
    for (let j = 1; j <= n; j++) d[i][j] = i ? 0 : j;
  }
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
  return d[m][n];
}
function fixTypo(groups, vocab, hays) {
  return groups.map((g) => {
    const w = g[0];
    if (g.length > 1 || w.length < 6 || hays.some((h) => h.includes(w)))
      return g;
    let best = null,
      bd = 3;
    vocab.forEach((v) => {
      if (Math.abs(v.length - w.length) > 2) return;
      const x = lev(w, v);
      if (x < bd || (x === bd && best && v.length > best.length)) {
        bd = x;
        best = v;
      }
    });
    return best && bd <= (w.length > 7 ? 2 : 1) ? [best] : g;
  });
}
function rank(rows, K, hay) {
  const sc = rows.map((d) => {
    const h = hay(d);
    let hit = 0,
      s = 0;
    K.forEach((g0) => {
      const g = g0.length > 1 ? g0.slice(1) : g0;
      const t = g.find((x) =>
        g.length === 1 && x.length <= 5
          ? new RegExp("(^|[^a-z0-9])" + x + "([^a-z0-9]|$)").test(h)
          : h.includes(x),
      );
      if (t) {
        hit++;
        s += g0[0].length > 2 ? 2 : 1;
        if (t === g0[0]) s += 1;
        s += g.filter((x) => h.includes(x)).length * 0.5;
      }
    });
    return { d, hit, s };
  });
  const full = sc.filter((x) => x.hit === K.length),
    use = full.length ? full : sc.filter((x) => x.hit > 0);
  return use.sort((a, b) => b.s - a.s || b.d.n - a.d.n).map((x) => x.d);
}
if (typeof module !== "undefined")
  module.exports = { groupsOf, rank, fixTypo, NORM };
