const JADWAL = [
  ["Daftar online", "27 Nov – 21 Des 2026"],
  ["Hasil seleksi administrasi", "5 – 8 Jan 2027"],
  ["Masa sanggah", "9 – 11 Jan 2027"],
  ["Tes SKD (CAT BKN)", "2 – 21 Feb 2027"],
  ["Hasil SKD", "1 – 7 Mar 2027"],
  ["Tes SKB", "30 Mar – 12 Apr 2027"],
  ["Pengumuman hasil akhir", "15 – 20 Apr 2027"],
  ["Isi DRH & usul NIP", "3 – 22 Mei 2027"],
];
const TOPIK = {
  jadwal: {
    k: [
      "jadwal",
      "tanggal",
      "kapan",
      "daftar sampai",
      "deadline",
      "batas daftar",
      "batas akhir",
      "timeline",
      "tahapan",
      "tahap",
      "pembukaan",
      "penutupan",
      "ditutup",
      "dibuka",
      "pengumuman",
    ],
    f: () =>
      card(
        "Jadwal penting",
        "<ul>" +
          JADWAL.map((j) => `<li><b>${j[0]}</b>: ${j[1]}</li>`).join("") +
          "</ul><p class='mu'>Jadwal bisa berubah. Pantau SSCASN.</p>",
      ),
  },
  syarat: {
    k: [
      "syarat",
      "umur",
      "usia",
      "ipk",
      "nilai rapor",
      "tinggi badan",
      "tinggi",
      "persyaratan",
      "batas umur",
      "ketentuan",
      "toefl",
      "ielts",
      "bahasa inggris wajib",
      "tato",
      "bertato",
      "buta warna",
      "menikah",
      "status nikah",
      "berat badan",
      "bmi",
      "akreditasi",
      "stuktur",
      "kriteria",
      "kualifikasi",
    ],
    f: () =>
      INS.map((x) =>
        card(
          "Syarat " + x.s,
          `<p><b>Usia:</b> ${x.usia}</p><p><b>Nilai:</b> ${x.ipk}</p><p class="mu">${x.kh}</p>${src(x.id, ["usia", "ipk", "kh"])}`,
        ),
      ).join(""),
  },
  tes: {
    k: [
      "tes",
      "skd",
      "skb",
      "cat",
      "twk",
      "tiu",
      "tkp",
      "passing",
      "passing grade",
      "ambang",
      "nilai minimal",
      "nilai ambang",
      "skor",
      "lulus",
      "kelulusan",
      "soal",
      "ujian",
      "kompetensi",
      "bobot",
      "wawancara",
      "psikotes",
      "kesamaptaan",
      "integrasi",
    ],
    f: () =>
      card(
        "Tes SKD (nilai minimal)",
        "<ul><li><b>Umum:</b> TWK 65, TIU 80, TKP 166</li><li><b>Cum laude:</b> total 311, TIU 85</li><li><b>Disabilitas &amp; Papua:</b> total 286, TIU 60</li></ul><p class='mu'>Nilai akhir = SKD 40% + SKB 60%. SKB untuk peringkat 3x formasi. Nilai SKD 2024 boleh dipakai (NIK dan jenjang sama).</p>",
      ),
  },
  daftar: {
    k: [
      "daftar",
      "mendaftar",
      "pendaftaran",
      "cara",
      "registrasi",
      "sscasn",
      "dokumen",
      "berkas",
      "upload",
      "unggah",
      "akun",
      "meterai",
      "materai",
      "e-meterai",
      "scan",
      "surat lamaran",
      "lamaran",
      "nik",
      "persyaratan dokumen",
    ],
    f: () =>
      card(
        "Cara daftar",
        "<ol style='padding-left:20px;margin:6px 0'><li>Buka <b>sscasn.bkn.go.id</b>, buat akun dengan NIK.</li><li>Pilih <b>1 instansi</b> dan <b>1 jabatan</b>.</li><li>Unggah scan berwarna (ijazah, transkrip, surat lamaran bermaterai).</li><li>Cek data, lalu selesaikan.</li></ol><p class='mu'>Daftar di 2 instansi = gugur. Dokumen tiap instansi beda.</p>",
      ),
  },
  tipu: {
    k: [
      "tipu",
      "penipuan",
      "calo",
      "biaya",
      "bayar",
      "gratis",
      "uang",
      "sogok",
      "suap",
      "titip",
      "orang dalam",
      "jalur belakang",
      "jalur khusus",
      "nembak",
      "waspada",
      "hoaks",
      "hoax",
      "palsu",
    ],
    f: () =>
      card(
        "Awas penipuan",
        "<p><b>Semua tahapan CPNS gratis.</b> Jangan percaya janji lulus dengan bayaran. Lapor lewat kontak resmi instansi.</p>",
        "warn",
      ),
  },
  skl: {
    k: [
      "skl",
      "surat keterangan lulus",
      "surat keterangan kelulusan",
      "ijazah sementara",
      "ijazah",
      "belum punya ijazah",
      "belum ada ijazah",
      "ijazah belum",
      "belum wisuda",
      "belum diwisuda",
      "baru lulus",
      "sudah sidang",
      "sudah yudisium",
      "yudisium",
    ],
    f: () =>
      card(
        "SKL / ijazah sementara",
        "<ul>" +
          INS.map(
            (x) =>
              `<li><b>${x.s}</b> <span class="tag">${SKL_INFO[x.id].s}</span><br>${SKL_INFO[x.id].t}</li>`,
          ).join("") +
          "</ul><p class='mu'>Tiga instansi menolak SKL secara tegas. Tiga lainnya tidak menyebutnya tetapi meminta ijazah atau transkrip, jadi tanyakan dulu ke helpdesk instansi sebelum mendaftar.</p>",
      ),
  },
  khusus: {
    k: [
      "disabilitas",
      "difabel",
      "penyandang",
      "tuna",
      "papua",
      "oap",
      "orang asli papua",
      "cum laude",
      "lulusan terbaik",
      "terbaik",
      "afirmasi",
      "khusus",
    ],
    f: () =>
      card(
        "Formasi khusus",
        "<p>Tergantung instansi: <b>Disabilitas</b>, <b>Papua</b>, <b>Lulusan Terbaik</b> (cum laude, akreditasi A/Unggul). Disabilitas: surat dokter RS pemerintah + video. Papua: surat kepala desa/suku.</p>",
      ),
  },
};
const SKL_INFO = {
  bssn: {
    s: "Tidak berlaku",
    t: "Wajib sudah punya ijazah saat mendaftar. Surat Keterangan Lulus atau ijazah sementara tidak berlaku.",
  },
  ma: {
    s: "Tidak diterima",
    t: "Surat Keterangan Kelulusan atau ijazah sementara tidak dapat diterima. Yang diunggah ijazah asli.",
  },
  kop: {
    s: "Tidak diterima",
    t: "Harus ijazah, bukan surat keterangan lulus, dari perguruan tinggi terakreditasi.",
  },
  kejaksaan: {
    s: "Tidak disebut",
    t: "SKL tidak disebut. Yang dipersyaratkan ijazah asli dari perguruan tinggi dan program studi terakreditasi.",
  },
  kemenkum: {
    s: "Tidak disebut",
    t: "SKL tidak disebut. Dokumen yang diunggah transkrip nilai dan bukti akreditasi.",
  },
  bpk: {
    s: "Tidak disebut",
    t: "SKL tidak disebut. Pelamar wajib memiliki ijazah, dan yang lulus tahap akhir menyerahkan ijazah asli.",
  },
};
const SIN = {
  ti: "informatika",
  it: "informatika",
  komputer: "informatika",
  akuntan: "akuntansi",
  perawat: "keperawatan",
  ners: "keperawatan",
  sma: "slta",
  smk: "slta",
  ipa: "slta",
  d3: "d3",
  s1: "s1",
  sarjana: "s1",
  dokter: "dokter",
};
const SW = new Set(
  "yang di ke dan atau untuk dari saya aku mau cari apa saja ada nya dong ya tolong info tentang lowongan formasi cpns jurusan prodi program studi yg dgn buat".split(
    " ",
  ),
);
const SSCASN_URL = "https://sscasn.bkn.go.id/";
const COL = {
  bssn: "#0e7490",
  ma: "#7c3aed",
  kejaksaan: "#b45309",
  kemenkum: "#047857",
  bpk: "#be123c",
  kop: "#2563eb",
};
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
function card(t, b, c = "") {
  return `<div class="card ${c}"><h3>${t}</h3>${b}</div>`;
}
const insBy = (id) => INS.find((x) => x.id === id);
let fIns = "",
  fJen = "";
/* ===== Lampiran sumber ===== */
const DOCN = {
  bssn: "BSSN",
  ma: "Mahkamah Agung",
  kejaksaan: "Kejaksaan",
  kemenkum: "Kemenkum",
  bpk: "BPK",
  kop: "Kemenkop",
};
const MAPG = [2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
  KMP = [12, 12, 12, 12, 13, 13, 14, 14, 14, 14, 15, 15, 16, 16, 17];
const KJL = [
  ["Tenaga Teknis no. 1", 1],
  ["Tenaga Teknis no. 2", 1],
  ["Tenaga Teknis no. 3", 1],
  ["Tenaga Kesehatan no. 1", 2],
  ["Tenaga Kesehatan no. 2", 2],
  ["Tenaga Kesehatan no. 3 sampai 12", 2],
  ["Tenaga Kesehatan no. 13", 3],
  ["Tenaga Kesehatan no. 14", 3],
  ["Tenaga Kesehatan no. 15", 3],
  ["Tenaga Kesehatan no. 16", 3],
  ["Tenaga Kesehatan no. 17", 3],
  ["Tenaga Kesehatan no. 18", 3],
  ["Tenaga Kesehatan no. 19", 3],
  ["Tenaga Kesehatan no. 20", 3],
  ["Tenaga Kesehatan no. 21", 3],
];
const _c = {};
DATA.forEach((d) => {
  d.k = _c[d.i] = (_c[d.i] ?? -1) + 1;
});
function rowRef(d) {
  const k = d.k,
    n = k + 1;
  let r = [];
  if (d.i === "bssn") r = [["Lampiran I", 13]];
  else if (d.i === "ma") r = [["Bab II, tabel no. " + n, MAPG[k]]];
  else if (d.i === "kejaksaan") {
    r = [["Bab I, " + KJL[k][0], KJL[k][1]]];
    if (k < 2) r.push(["Bab II, deskripsi jabatan no. " + n, k ? 4 : 3]);
  } else if (d.i === "kemenkum") r = [["Lampiran, no. " + n, KMP[k]]];
  else if (d.i === "bpk") r = [["Bagian A, no. " + n, k ? 2 : 1]];
  else if (d.i === "kop")
    r = [
      ["Bagian C, Tabel 1, no. " + n, k < 16 ? 2 : 3],
      ["Lampiran I (jurusan)", 9],
    ];
  if (d.c && REF[d.i].kh) r = r.concat(REF[d.i].kh);
  return r;
}
function lnk(id, r) {
  return `<a href="${insBy(id).pdf}#page=${r[1]}" target="_blank" rel="noopener">${esc(r[0])}, hlm. ${r[1]}</a>`;
}
function src(id, keys, extra) {
  let r = [];
  (keys || []).forEach((k) => {
    r = r.concat(REF[id][k] || []);
  });
  r = r.concat(extra || []);
  const seen = new Set();
  r = r.filter((x) => {
    const s = x.join("|");
    if (seen.has(s)) return false;
    seen.add(s);
    return true;
  });
  if (!r.length) return "";
  return `<div class="src"><b>Sumber:</b> Dokumen ${esc(DOCN[id])}<div>${r.map((x) => lnk(id, x)).join(" &middot; ")}</div></div>`;
}
function srcAll(keys) {
  const g = INS.map((x) => {
    let r = [];
    keys.forEach((k) => {
      r = r.concat(REF[x.id][k] || []);
    });
    return r.length
      ? `<div class="sg"><span>${esc(DOCN[x.id])}</span> ${r.map((y) => lnk(x.id, y)).join(" &middot; ")}</div>`
      : "";
  }).join("");
  return g ? `<div class="src"><b>Sumber:</b>${g}</div>` : "";
}
const TK = {
  jadwal: ["jadwal"],
  tes: ["tes", "ambang", "skd24"],
  daftar: ["daftar"],
  tipu: ["biaya"],
  khusus: ["khusus"],
  skl: ["skl"],
};

let _hays = null,
  _vocab = null;
const hayOf = (d) =>
  (
    d.j +
    " " +
    d.p +
    " " +
    d.jj +
    " " +
    d.c +
    " " +
    insBy(d.i).s +
    " " +
    insBy(d.i).n
  ).toLowerCase();
function vocab() {
  if (!_hays) {
    _hays = DATA.map(hayOf);
    _vocab = [
      ...new Set(
        _hays
          .join(" ")
          .split(/[^a-z0-9]+/)
          .filter((w) => w.length >= 5),
      ),
    ];
  }
  return { h: _hays, v: _vocab };
}
function localExtract(q) {
  // frasa SKL ("surat keterangan lulus", "baru lulus") jangan ikut memicu topik tes lewat kata "lulus"
  const low = NORM(q)
    .replace(/surat keterangan (lulus|kelulusan)/g, "skl")
    .replace(/baru lulus/g, "baru");
  const topik = Object.keys(TOPIK).filter((k) =>
    TOPIK[k].k.some((w) => new RegExp("(^|[^a-z0-9])" + w).test(low)),
  );
  const ins = INS.filter((x) =>
    x.al.some((a) => new RegExp("\\b" + a + "\\b").test(low)),
  ).map((x) => x.id);
  const stopT = new Set(Object.values(TOPIK).flatMap((o) => o.k));
  let g = groupsOf(q).filter(
    (x) => !stopT.has(x[0]) && !INS.some((i) => i.al.includes(x[0])),
  );
  const V = vocab();
  g = fixTypo(g, V.v, V.h);
  return { kata_kunci: g, instansi: ins, topik };
}
const AI_MAX = 15; // batas panggilan AI per perangkat per hari
const aiCache = new Map(); // pertanyaan yang sama tidak dikirim ulang
const hariIni = () => new Date().toISOString().slice(0, 10);
function aiTerpakai() {
  try {
    const o = JSON.parse(localStorage.getItem("aiq") || "{}");
    return o.d === hariIni() ? o.n : 0;
  } catch (e) {
    return 0;
  }
}
function aiCatat() {
  try {
    localStorage.setItem(
      "aiq",
      JSON.stringify({ d: hariIni(), n: aiTerpakai() + 1 }),
    );
  } catch (e) {}
}
async function callAI(prompt, json) {
  if (!CFG.PROXY_URL && !CFG.GEMINI_KEY)
    return { err: "AI belum dikonfigurasi" };
  if (aiTerpakai() >= AI_MAX)
    return { err: "Batas pencarian AI hari ini sudah tercapai" };
  try {
    const u =
      CFG.PROXY_URL ||
      `https://generativelanguage.googleapis.com/v1beta/models/${CFG.MODEL}:generateContent?key=${CFG.GEMINI_KEY}`;
    const r = await fetch(u, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: json
          ? { responseMimeType: "application/json", temperature: 0 }
          : { temperature: 0.2 },
      }),
    });
    const j = await r.json();
    if (j.error) return { err: "AI sedang sibuk atau kuota habis" };
    aiCatat();
    return {
      text: j.candidates[0].content.parts.map((x) => x.text || "").join(""),
    };
  } catch (e) {
    return { err: "AI tidak bisa dihubungi" };
  }
}
/* Langkah 1: AI hanya mengambil kata kunci (tidak menjawab). */
async function aiKeywords(q) {
  q = q.slice(0, 200);
  const ck = "k|" + NORM(q);
  if (aiCache.has(ck)) return aiCache.get(ck);
  const p =
    'Tugasmu HANYA mengekstrak kata kunci pencarian formasi CPNS dari kalimat pengguna. JANGAN menjawab pertanyaan. Balas JSON saja: {"kata_kunci":[],"instansi":[],"topik":[]}.\n' +
    "- kata_kunci: nama jurusan, jabatan, atau jenjang (slta, d3, s1, s2, profesi) dalam bahasa Indonesia baku, huruf kecil, singkat (1-3 kata), maksimal 5. Abaikan kata umum seperti lulusan, bisa, mau, cari, lowongan, ijazah, SKL.\n" +
    "- instansi: hanya dari bssn, ma, kejaksaan, kemenkum, bpk, kop, jika disebut.\n" +
    "- topik: hanya dari jadwal, syarat, tes, daftar, tipu, khusus, skl, jika pengguna menanyakan hal itu (skl = surat keterangan lulus / ijazah sementara / belum punya ijazah).\n" +
    'Contoh: "saya lulusan TI mau daftar di bpk" -> {"kata_kunci":["informatika"],"instansi":["bpk"],"topik":[]}\n' +
    'Contoh: "baru lulus, ijazah S1 ilmu komputer belum keluar, bisa pakai SKL?" -> {"kata_kunci":["s1","ilmu komputer"],"instansi":[],"topik":["skl"]}\n' +
    'Contoh: "kapan SKD dan berapa nilai minimalnya" -> {"kata_kunci":[],"instansi":[],"topik":["jadwal","tes"]}\n' +
    "Kalimat pengguna: " +
    q;
  const r = await callAI(p, true);
  if (r.err) return r;
  try {
    const o = JSON.parse(r.text.replace(/```json|```/g, "").trim());
    const out = {
      kata_kunci: (o.kata_kunci || [])
        .map((w) => NORM(String(w)))
        .filter(Boolean)
        .slice(0, 5),
      instansi: (o.instansi || []).filter((i) => insBy(i)),
      topik: (o.topik || []).filter((t) => TOPIK[t]),
    };
    aiCache.set(ck, out);
    return out;
  } catch (e) {
    return { err: "Balasan AI tidak terbaca" };
  }
}
/* Langkah 2 (cadangan): hanya dipakai kalau kata kunci tidak ketemu. Dasarnya teks data situs, bukan PDF. */
async function aiAnswer(q) {
  q = q.slice(0, 200);
  const ck = "a|" + NORM(q);
  if (aiCache.has(ck)) return aiCache.get(ck);
  const sebut = localExtract(q).instansi; // kalau instansi disebut, kirim jabatan instansi itu saja
  const ins = INS.map(
    (x) =>
      `${x.n} | total ${x.tot} | usia: ${x.usia} | nilai: ${x.ipk} | khusus: ${x.kh}`,
  ).join("\n");
  const jab = DATA.filter((d) => !sebut.length || sebut.includes(d.i))
    .map(
      (d) =>
        `${insBy(d.i).s} | ${d.j} | ${d.jj} | ${d.p.slice(0, 70)} | ${d.n}`,
    )
    .join("\n");
  const p =
    "Kamu asisten info CPNS 2026. Jawab dalam bahasa Indonesia yang santai dan singkat (maksimal 5 kalimat), HANYA berdasarkan DATA di bawah. Sebut nama instansinya. Jika jawabannya tidak ada di data, katakan belum menemukannya di data situs dan sarankan cek pengumuman resmi instansi atau SSCASN. Jangan mengarang dan jangan menjanjikan kelulusan.\n\nDATA INSTANSI:\n" +
    ins +
    "\n\nSKL / IJAZAH SEMENTARA:\n" +
    INS.map((x) => `${x.s}: ${SKL_INFO[x.id].t}`).join("\n") +
    "\n\nJADWAL: " +
    JADWAL.map((j) => j.join(": ")).join("; ") +
    "\n\nDAFTAR JABATAN (instansi | jabatan | jenjang | jurusan | jumlah | catatan):\n" +
    jab +
    "\n\nPERTANYAAN: " +
    q;
  const r = await callAI(p, false);
  if (!r.err) aiCache.set(ck, r);
  return r;
}
function hasil(ex) {
  let rows = DATA.filter(
    (d) =>
      (!fIns || d.i === fIns) &&
      (!fJen || d.jj === fJen) &&
      (!ex.instansi.length || ex.instansi.includes(d.i)),
  );
  const K = ex.kata_kunci;
  if (K.length) {
    rows = rank(rows, K, hayOf);
  } else if (!ex.topik.length || fIns || fJen || ex.instansi.length) {
    rows = rows.slice().sort((a, b) => b.n - a.n);
  } else rows = [];
  return rows;
}
function links(x) {
  return `<div class="links"><a class="btn" href="${SSCASN_URL}" target="_blank" rel="noopener">Daftar di BKN</a><a class="btn o" href="${x.l[0].u}" target="_blank" rel="noopener">Situs resmi</a><a class="btn o" href="${x.pdf}" target="_blank" rel="noopener">Dokumen</a></div>`;
}
function sumber() {
  $("#sumber").innerHTML = INS.map(
    (x) =>
      `<div class="card ac" style="--c:${COL[x.id]}"><h3>${esc(x.n)}</h3>${links(x)}</div>`,
  ).join("");
}
function rowHtml(d) {
  const x = insBy(d.i);
  return `<div class="card ac" style="--c:${COL[d.i]}"><div class="row"><h3>${esc(d.j)}</h3><span class="big">${d.n}</span></div><span class="tag">${esc(x.s)}</span>${d.jj !== "?" ? `<span class="tag">${esc(d.jj)}</span>` : ""}<p class="mu" style="margin:6px 0 0"><b>Jurusan:</b> ${esc(d.p)}</p>${d.c ? `<p class="mu" style="margin:4px 0 0">${esc(d.c)}</p>` : ""}${src(d.i, [], rowRef(d))}${links(x)}</div>`;
}
function insHtml(x) {
  return `<div class="card ac" style="--c:${COL[x.id]}"><div class="row"><h3>${esc(x.n)}</h3><span class="big">${x.tot.toLocaleString("id-ID")}</span></div><p class="mu" style="margin:0">formasi · ${DATA.filter((d) => d.i === x.id).length} jabatan</p><p><b>Usia:</b> ${esc(x.usia)}</p><p><b>Nilai:</b> ${esc(x.ipk)}</p><p class="mu">${esc(x.kh)}</p>${src(x.id, ["total", "usia", "ipk", "kh"])}<div class="links"><button class="btn o" data-i="${x.id}">Lihat ${DATA.filter((d) => d.i === x.id).length} jabatan</button></div>${links(x)}</div>`;
}
function home() {
  $("#out").innerHTML = "<h2>Pilih instansi</h2>" + INS.map(insHtml).join("");
}
let seq = 0;
function busy(on) {
  const bt = $("#btn-search");
  if (bt) bt.disabled = on;
  $("#out").setAttribute("aria-busy", on ? "true" : "false");
}
function loading(msg) {
  busy(true);
  $("#ai").innerHTML =
    `<div class="ld" role="status"><i></i><span>${msg}</span></div>`;
  $("#out").innerHTML =
    '<div class="sk"></div><div class="sk"></div><div class="sk"></div>';
}
function setLd(msg) {
  const s = $("#ai .ld span");
  if (s) s.textContent = msg;
}
async function cari(q) {
  q = q.trim();
  const my = ++seq; // permintaan terbaru; hasil permintaan lama dibuang supaya tidak menimpa
  busy(false);
  if (!q && !fIns && !fJen) {
    home();
    $("#ai").textContent = "";
    return;
  }
  const loc = localExtract(q);
  let ex = loc,
    info = "",
    box = "";
  // Hemat kuota: kalau kata kunci pendek (maks. 2 kata) dan pencarian cepat sudah menemukan hasil, AI tidak dipanggil.
  const lokalJelas =
    q.split(/\s+/).length <= 2 &&
    (loc.kata_kunci.length || loc.instansi.length || loc.topik.length) &&
    (loc.topik.length || hasil(loc).length > 0);
  const useAI = !!q && $("#use-ai").checked && !lokalJelas;
  let aiOk = false;
  if (useAI) {
    loading("AI sedang membaca pertanyaanmu…");
    const a = await aiKeywords(q);
    if (my !== seq) return;
    if (a.err) info = esc(a.err) + ". Memakai pencarian cepat.";
    else {
      aiOk = true;
      const ai = {
        kata_kunci: a.kata_kunci.map(groupOfTerm),
        instansi: [...new Set([...a.instansi, ...loc.instansi])],
        topik: [...new Set([...a.topik, ...loc.topik])],
      };
      if (ai.kata_kunci.length || ai.instansi.length || ai.topik.length) {
        ex = ai;
        // jika kata kunci AI tidak membuahkan hasil tapi pencarian cepat ada hasil, pakai yang cepat
        if (!ai.topik.length && !hasil(ai).length && hasil(loc).length)
          ex = loc;
        else
          info =
            "AI membaca kata kunci: " +
            esc([...a.kata_kunci, ...a.topik].join(", "));
      }
    }
  }
  let rows = hasil(ex);
  const paham =
    ex.kata_kunci.length ||
    ex.instansi.length ||
    ex.topik.length ||
    fIns ||
    fJen;
  if (useAI && aiOk && !paham) rows = [];
  const nihil = useAI && aiOk && !rows.length && !ex.topik.length;
  if (nihil) {
    setLd("Kata kunci tidak ketemu, AI mencari jawaban di data situs…");
    const r = await aiAnswer(q);
    if (my !== seq) return;
    if (r.err) info = esc(r.err) + ".";
    else
      box = `<div class="ai-box"><div class="ai-box-header">Jawaban AI</div><p>${esc(r.text).replace(/\n/g, "<br>")}</p><p class="mu">Dijawab dari data situs, bukan dari kata kunci. AI bisa keliru, cocokkan dengan pengumuman resmi.</p></div>`;
  }
  $("#ai").innerHTML = (info ? `<div>${info}</div>` : "") + box;
  let h = ex.topik
    .map((t) => {
      const s = TOPIK[t].f();
      return TK[t] ? s.replace(/<\/div>$/, srcAll(TK[t]) + "</div>") : s;
    })
    .join("");
  if (ex.topik.length)
    h += card(
      "Info selengkapnya",
      `<p class="mu">Selalu cocokkan dengan pengumuman resmi.</p><div class="links"><a class="btn" href="${SSCASN_URL}" target="_blank" rel="noopener">Buka BKN (SSCASN)</a><a class="btn o" href="#sumber">Sumber resmi</a></div>`,
    );
  if (rows.length) {
    const tot = rows.reduce((s, d) => s + d.n, 0);
    h +=
      `<h2>${rows.length} jabatan ditemukan · ${tot.toLocaleString("id-ID")} formasi</h2>` +
      rows.map(rowHtml).join("");
  } else if (!ex.topik.length && !box)
    h += card(
      "Belum ketemu",
      "<p>Coba kata lain, mis. <b>hukum</b>, <b>akuntansi</b>, <b>informatika</b>, <b>keperawatan</b>, <b>SMA</b>.</p>",
    );
  $("#out").innerHTML = h;
  busy(false);
}
function chips(el, items, get, set) {
  el.innerHTML = items
    .map(
      (i) =>
        `<button type="button" class="chip ${get() === i[0] ? "on" : ""}" data-v="${i[0]}">${i[1]}</button>`,
    )
    .join("");
  el.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    set(get() === b.dataset.v ? "" : b.dataset.v);
    draw();
    cari($("#q").value);
  };
}
function draw() {
  chips(
    $("#fi"),
    INS.map((x) => [x.id, x.s]),
    () => fIns,
    (v) => (fIns = v),
  );
  chips(
    $("#fj"),
    [
      ["SLTA", "SMA/SMK"],
      ["D3", "D3"],
      ["S1", "S1"],
      ["S2", "S2"],
      ["Profesi", "Profesi"],
    ],
    () => fJen,
    (v) => (fJen = v),
  );
}
$("#quick").innerHTML = [
  ["jadwal", "Jadwal"],
  ["syarat umur ipk", "Syarat"],
  ["tes skd", "Tes"],
  ["cara daftar", "Cara daftar"],
  ["awas penipuan", "Penipuan"],
  ["disabilitas", "Khusus"],
  ["skl ijazah", "SKL / Ijazah"],
]
  .map(
    (c) =>
      `<button type="button" class="chip" data-q="${c[0]}">${c[1]}</button>`,
  )
  .join("");
$("#quick").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    $("#q").value = b.dataset.q;
    cari(b.dataset.q);
  }
};
$("#out").onclick = (e) => {
  const b = e.target.closest("button[data-i]");
  if (b) {
    fIns = b.dataset.i;
    draw();
    cari($("#q").value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};
$("#f").onsubmit = (e) => {
  e.preventDefault();
  closeP();
  cari($("#q").value).then(go);
};
function go() {
  const o = $("#out").getBoundingClientRect();
  if (o.top > window.innerHeight * 0.6 || o.top < 0)
    window.scrollTo({ top: scrollY + o.top - 70, behavior: "smooth" });
}
function closeP() {
  document.querySelectorAll(".pp").forEach((x) => (x.hidden = true));
  document.querySelectorAll(".tgl").forEach((x) => {
    x.classList.remove("on");
    x.setAttribute("aria-expanded", "false");
  });
}
document.querySelectorAll(".tgl").forEach(
  (b) =>
    (b.onclick = () => {
      const t = $("#p-" + b.dataset.p),
        open = t.hidden;
      closeP();
      if (open) {
        t.hidden = false;
        b.classList.add("on");
        b.setAttribute("aria-expanded", "true");
      }
    }),
);
$("#p-quick").addEventListener("click", (e) => {
  if (e.target.closest("button")) {
    closeP();
    setTimeout(go, 120);
  }
});
function badge() {
  const n = (fIns ? 1 : 0) + (fJen ? 1 : 0);
  $("#fc").textContent = n || "";
  const L = { SLTA: "SMA/SMK" };
  $("#act").innerHTML =
    (fIns
      ? `<button type="button" class="chip on" data-x="i">${esc(insBy(fIns).s)} &times;</button>`
      : "") +
    (fJen
      ? `<button type="button" class="chip on" data-x="j">${esc(L[fJen] || fJen)} &times;</button>`
      : "");
}
$("#act").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.x === "i") fIns = "";
  else fJen = "";
  draw();
  cari($("#q").value);
};
const _d = draw;
draw = function () {
  _d();
  badge();
};

$("#use-ai").onchange = (e) => {
  if (!e.target.checked) $("#ai").innerHTML = "";
};

draw();
home();
sumber();
