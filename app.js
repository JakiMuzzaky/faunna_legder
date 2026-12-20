const SCALE_OPTIONS = [
  { label: "Tidak", value: 0 },
  { label: "Cukup", value: 0.25 },
  { label: "Sesuai", value: 0.5 },
  { label: "Sangat", value: 0.75 },
  { label: "Pasti", value: 1.0 },
];

const PALET_SPESIES = {
  BRG: { bg: "#e8efe9", fg: "#1d3b2b", icon: "🦜" },
  IKN: { bg: "#e6eff5", fg: "#19435c", icon: "🐠" },
  MAM: { bg: "#f6ece3", fg: "#7a3e16", icon: "🐾" },
  RPT: { bg: "#eaf1e4", fg: "#2d4c1e", icon: "🦎" },
};

function buatSvgPlaceholder(nama, idSpesies) {
  const p = PALET_SPESIES[idSpesies] || { bg: "#eceae3", fg: "#1e2822", icon: "🌿" };
  const label = String(nama)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="${p.bg}"/>
      <circle cx="300" cy="175" r="78" fill="#ffffff" fill-opacity="0.72"/>
      <text x="300" y="202" text-anchor="middle" font-size="76">${p.icon}</text>
      <text x="300" y="305" text-anchor="middle" font-family="system-ui,sans-serif" font-size="26" font-weight="700" fill="${p.fg}">${label}</text>
      <text x="300" y="344" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" fill="#5d6760">Kode ${idSpesies}</text>
    </svg>`.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const PROFILES = {
  // BURUNG (BRG)
  B01: {
    id: "B01",
    species: "BRG",
    title: "Perch & Enrichment Bird",
    subtitle: "Interactive Aviary • Menengah",
    examples: "Cockatiel (Falk), Lovebird, Sun Conure",
    needs: "Sangkar lebar, mainan foraging, rutinitas tidur",
    advice: "Hindari asap dapur/teflon dan jaga durasi gelap malam hari.",
    summary: "Pas untuk pemilik yang punya waktu melatih dan mengganti mainan secara berkala.",
    specimens: [
      { name: "Cockatiel (Falk)", img: "assets/img/cockatiel.jpg" },
      { name: "Lovebird", img: "assets/img/lovebird.jpg" },
      { name: "Sun Conure", img: "assets/img/sun-conure.jpg" },
    ],
  },
  B02: {
    id: "B02",
    species: "BRG",
    title: "Calm Song & Low-Stress",
    subtitle: "Quiet Perch Setup • Pemula",
    examples: "Parkit (Budgerigar), Finch (Zebra/Gouldian), Java Sparrow",
    needs: "Posisi jauh dari pintu/TV, pakan biji-pelet seimbang",
    advice: "Jaga jarak kandang dari sinar matahari langsung dan angin kencang.",
    summary: "Cocok untuk menikmati kicau dan keindahan tanpa tuntutan interaksi intens.",
    specimens: [
      { name: "Parkit (Budgerigar)", img: "assets/img/parkit.jpg" },
      { name: "Finch", img: "assets/img/finch.jpg" },
      { name: "Java Sparrow", img: "assets/img/java-sparrow.jpg" },
    ],
  },
  B03: {
    id: "B03",
    species: "BRG",
    title: "Flight & Social Companion",
    subtitle: "Free-Room Supervised • Berpengalaman",
    examples: "Green-cheeked Conure, African Grey, Macaw Kecil",
    needs: "Ruang terbang aman, interaksi vokal, mandi rutin",
    advice: "Pasang tirai/penanda kaca agar burung tidak menabrak jendela.",
    summary: "Membutuhkan komitmen waktu harian tinggi serta pengawasan ketat.",
    specimens: [
      { name: "Green-cheeked Conure", img: "assets/img/gcc.jpg" },
      { name: "African Grey", img: "assets/img/african-grey.jpg" },
      { name: "Macaw Kecil", img: "assets/img/mini-macaw.jpg" },
    ],
  },

  // IKAN (IKN)
  I01: {
    id: "I01",
    species: "IKN",
    title: "Hardy Community Tank",
    subtitle: "Freshwater Setup • Pemula",
    examples: "Betta (Cupang), Guppy, Platy, Corydoras",
    needs: "Filter biologis, siklus nitrogen, ganti air berkala",
    advice: "Lakukan cycling tank sebelum memasukkan ikan utama.",
    summary: "Ideal untuk akuarium stabil dengan perawatan mingguan yang konsisten.",
    specimens: [
      { name: "Betta (Cupang)", img: "assets/img/betta.jpg" },
      { name: "Guppy", img: "assets/img/guppy.jpg" },
      { name: "Corydoras", img: "assets/img/corydoras.jpg" },
    ],
  },
  I02: {
    id: "I02",
    species: "IKN",
    title: "Aquascape & Nano Focus",
    subtitle: "Planted Tank • Menengah",
    examples: "Neon Tetra, Harlequin Rasbora, Udang Red Cherry",
    needs: "Cahaya terukur, nutrisi/CO2 ringan, trimming",
    advice: "Pantau algae dan kestabilan pH secara berkala.",
    summary: "Menekankan komposisi visual tanaman air dan ikan ukuran kecil.",
    specimens: [
      { name: "Neon Tetra", img: "assets/img/neon-tetra.jpg" },
      { name: "Harlequin Rasbora", img: "assets/img/rasbora.jpg" },
      { name: "Udang Red Cherry", img: "assets/img/red-cherry.jpg" },
    ],
  },
  I03: {
    id: "I03",
    species: "IKN",
    title: "Parameter & Flow Specialist",
    subtitle: "High-Care Tank • Berpengalaman",
    examples: "Discus, Ram Cichlid, Crystal Red Shrimp",
    needs: "Arus kuat/oksigen, chiller/heater, tes rutin",
    advice: "Siapkan air cadangan terukur dan cadangan pompa/aerasi.",
    summary: "Untuk spesies sensitif yang menuntut disiplin tinggi pada parameter air.",
    specimens: [
      { name: "Discus", img: "assets/img/discus.jpg" },
      { name: "Ram Cichlid", img: "assets/img/ram-cichlid.jpg" },
      { name: "Crystal Red Shrimp", img: "assets/img/crs.jpg" },
    ],
  },

  // MAMALIA (MAM)
  M01: {
    id: "M01",
    species: "MAM",
    title: "Companion Indoor Kecil",
    subtitle: "Low-Noise / Apartment • Pemula",
    examples: "Hamster Syrian, Guinea Pig, Landak Mini (Hedgehog)",
    needs: "Kandang hangat, litter rutin, handling harian",
    advice: "Siapkan ruang bebas angin kencang dan jadwal pembersihan teratur.",
    summary: "Cocok untuk pemilik yang ingin interaksi dekat tanpa memakan banyak ruang.",
    specimens: [
      { name: "Hamster Syrian", img: "assets/img/hamster.jpg" },
      { name: "Guinea Pig", img: "assets/img/guinea-pig.jpg" },
      { name: "Landak Mini", img: "assets/img/hedgehog.jpg" },
    ],
  },
  M02: {
    id: "M02",
    species: "MAM",
    title: "Active Space & Enrichment",
    subtitle: "Playpen / High Energy • Menengah",
    examples: "Sugar Glider, Kelinci (Indoor Free-Roam), Ferret",
    needs: "Area lari luas, puzzle feeder, grooming berkala",
    advice: "Batasi akses kabel dan sediakan jalur eksplorasi aman.",
    summary: "Pas untuk mamalia lincah yang cepat bosan dan butuh ruang gerak.",
    specimens: [
      { name: "Sugar Glider", img: "assets/img/sugar-glider.jpg" },
      { name: "Kelinci", img: "assets/img/kelinci-indoor.jpg" },
      { name: "Ferret", img: "assets/img/ferret.jpg" },
    ],
  },
  M03: {
    id: "M03",
    species: "MAM",
    title: "Quiet Coat Specialist",
    subtitle: "Grooming & Routine • Menengah",
    examples: "Chinchilla, Kucing Ras Bulu Panjang (Persian/Ragdoll)",
    needs: "Sisir rutin, suhu stabil, diet terukur",
    advice: "Biasakan handling singkat sejak awal agar tidak stres saat disisir.",
    summary: "Fokus pada kesehatan bulu, kulit sensitif, dan rutinitas harian.",
    specimens: [
      { name: "Chinchilla", img: "assets/img/chinchilla.jpg" },
      { name: "Kucing Persian/Ragdoll", img: "assets/img/persian.jpg" },
      { name: "Guinea Pig Longhair", img: "assets/img/guinea-pig.jpg" },
    ],
  },

  // REPTIL (RPT)
  R01: {
    id: "R01",
    species: "RPT",
    title: "Arboreal Basking Setup",
    subtitle: "Warm & Humid Terrarium • Menengah",
    examples: "Green Iguana, Crested Gecko, Water Dragon",
    needs: "Basking spot tinggi, UVB tepat, misting stabil",
    advice: "Gunakan termometer digital di titik panas dan dingin.",
    summary: "Dirancang untuk reptil pemanjat dengan gradien vertikal.",
    specimens: [
      { name: "Green Iguana", img: "assets/img/green-iguana.jpg" },
      { name: "Crested Gecko", img: "assets/img/crested-gecko.jpg" },
      { name: "Water Dragon", img: "assets/img/water-dragon.jpg" },
    ],
  },
  R02: {
    id: "R02",
    species: "RPT",
    title: "Desert / Arid Ground Setup",
    subtitle: "Dry Gradient Enclosure • Pemula",
    examples: "Leopard Gecko, Bearded Dragon, Uromastyx",
    needs: "Substrate kering, hot hide, kalsium terukur",
    advice: "Hindari batu pemanas tanpa thermostat untuk mencegah luka bakar.",
    summary: "Lebih sederhana soal kelembapan udara, namun tetap butuh kontrol suhu.",
    specimens: [
      { name: "Leopard Gecko", img: "assets/img/leopard-gecko.jpg" },
      { name: "Bearded Dragon", img: "assets/img/bearded-dragon.jpg" },
      { name: "Uromastyx", img: "assets/img/uromastyx.jpg" },
    ],
  },
  R03: {
    id: "R03",
    species: "RPT",
    title: "Bioactive & Microclimate Pro",
    subtitle: "Controlled Vivarium • Berpengalaman",
    examples: "Dart Frog / Bioactive Gecko, Red-Eyed Crocodile Skink",
    needs: "Drainase berlapis, hygrometer akurat, UV terjadwal",
    advice: "Catat jadwal ganti UVB dan pembersihan spot limbah.",
    summary: "Cocok untuk pemelihara yang siap merawat ekosistem mikro secara aktif.",
    specimens: [
      { name: "Dart Frog", img: "assets/img/dart-frog.jpg" },
      { name: "Bioactive Gecko", img: "assets/img/leopard-gecko.jpg" },
      { name: "Crocodile Skink", img: "assets/img/crocodile-skink.jpg" },
    ],
  },
};

const DATA = {
  BRG: {
    name: "Burung",
    profileIds: ["B01", "B02", "B03"],
    criteria: [
      { id: "BK01", target: "B01", cat: "Aktivitas", title: "Siap menyediakan enrichment & interaksi suara harian", desc: "Merujuk ke B01 — menyukai respons dan latihan ringan.", cfRule: 0.75 },
      { id: "BK02", target: "B02", cat: "Lingkungan", title: "Rumah bebas asap rokok, dupa, parfum menyengat & teflon", desc: "Merujuk ke B02 — proteksi dasar kandang tenang.", cfRule: 0.70 },
      { id: "BK03", target: "B03", cat: "Ruang", title: "Bisa menyediakan sangkar lebar ke samping untuk mengepak", desc: "Merujuk ke B03 — lebih penting daripada sekadar tinggi.", cfRule: 0.85 },
      { id: "BK04", target: "B02", cat: "Kebisingan", title: "Nyaman dengan kicauan pagi/sore atau panggilan rutin", desc: "Merujuk ke B02 — karakter vokal ringan.", cfRule: 0.80 },
      { id: "BK05", target: "B01", cat: "Tidur", title: "Bisa menutup/menggelapkan area tidur 10–12 jam per malam", desc: "Merujuk ke B01 — menjaga ritme hormon dan emosi.", cfRule: 0.80 },
      { id: "BK06", target: "B01", cat: "Foraging", title: "Mau menyembunyikan pakan di mainan kertas/kayu aman", desc: "Merujuk ke B01 — melatih paruh dan mental.", cfRule: 0.75 },
      { id: "BK07", target: "B02", cat: "Mandi", title: "Siap menyediakan spray mist atau bak mandi dangkal", desc: "Merujuk ke B02 — menjaga kondisi bulu dan kulit.", cfRule: 0.65 },
      { id: "BK08", target: "B03", cat: "Tangkringan", title: "Bersedia memakai variasi diameter kayu alami", desc: "Merujuk ke B03 — mencegah masalah telapak kaki.", cfRule: 0.75 },
      { id: "BK09", target: "B01", cat: "Diet", title: "Siap mengombinasikan pelet, sayur segar, dan buah terukur", desc: "Merujuk ke B01 — menjaga nutrisi seimbang.", cfRule: 0.70 },
      { id: "BK10", target: "B02", cat: "Ventilasi", title: "Sirkulasi udara lancar tanpa angin kencang langsung", desc: "Merujuk ke B02 — menghindari draft dingin.", cfRule: 0.70 },
      { id: "BK11", target: "B01", cat: "Kebersihan", title: "Siap membersihkan alas & wadah air setiap hari", desc: "Merujuk ke B01 — mencegah jamur dan bakteri.", cfRule: 0.75 },
      { id: "BK12", target: "B03", cat: "Keamanan", title: "Menjauhkan kabel, tanaman beracun & kipas saat free-flight", desc: "Merujuk ke B03 — risiko cedera fatal di dalam ruangan.", cfRule: 0.85 },
      { id: "BK13", target: "B03", cat: "Sosial", title: "Punya waktu pendampingan minimal 30–60 menit/hari", desc: "Merujuk ke B03 — mengurangi stres dan cabut bulu.", cfRule: 0.80 },
      { id: "BK14", target: "B02", cat: "Suhu", title: "Suhu ruang relatif stabil tanpa lonjakan ekstrem", desc: "Merujuk ke B02 — menjaga metabolisme tetap tenang.", cfRule: 0.70 },
      { id: "BK15", target: "B01", cat: "Cahaya", title: "Mendapat paparan cahaya pagi alami atau full-spectrum", desc: "Merujuk ke B01 — mendukung ritme sirkadian.", cfRule: 0.75 },
      { id: "BK16", target: "B02", cat: "Pakan", title: "Menghindari cokelat, alpukat, kafein, alkohol & garam", desc: "Merujuk ke B02 — bahan yang bersifat toksik bagi burung.", cfRule: 0.75 },
      { id: "BK17", target: "B01", cat: "Mainan", title: "Siap merotasi mainan shreddable secara berkala", desc: "Merujuk ke B01 — mencegah kebosanan berulang.", cfRule: 0.70 },
      { id: "BK18", target: "B03", cat: "Monitoring", title: "Mampu memantau konsistensi feses & nafsu makan", desc: "Merujuk ke B03 — indikator awal kondisi kesehatan.", cfRule: 0.75 },
      { id: "BK19", target: "B03", cat: "Biaya", title: "Siap mengalokasikan dana cek kesehatan & pakan layak", desc: "Merujuk ke B03 — perawatan preventif jangka panjang.", cfRule: 0.75 },
      { id: "BK20", target: "B02", cat: "Penitipan", title: "Punya rencana sitter/penitipan saat bepergian", desc: "Merujuk ke B02 — tidak bisa ditinggal lama tanpa pakan/air.", cfRule: 0.65 },
    ],
  },
  IKN: {
    name: "Ikan",
    profileIds: ["I01", "I02", "I03"],
    criteria: [
      { id: "IK01", target: "I01", cat: "Filtrasi", title: "Siap menjalankan filter biologis & rutin ganti air", desc: "Merujuk ke I01 — kunci utama kestabilan amonia.", cfRule: 0.80 },
      { id: "IK02", target: "I01", cat: "Ruang", title: "Menyediakan tank sesuai ukuran dewasa & bioload ikan", desc: "Merujuk ke I01 — hindari bowl sempit tanpa sirkulasi.", cfRule: 0.75 },
      { id: "IK03", target: "I03", cat: "Cycling", title: "Bersedia melakukan nitrogen cycle sebelum tebar ikan", desc: "Merujuk ke I03 — menekan risiko kematian mendadak.", cfRule: 0.85 },
      { id: "IK04", target: "I03", cat: "Parameter", title: "Siap mengecek pH, suhu, dan TDS/GH secara berkala", desc: "Merujuk ke I03 — menyesuaikan karakter spesies air.", cfRule: 0.90 },
      { id: "IK05", target: "I01", cat: "Water Change", title: "Rutin siphon & ganti air 20–30% tiap minggu", desc: "Merujuk ke I01 — menjaga nitrat tetap rendah.", cfRule: 0.75 },
      { id: "IK06", target: "I03", cat: "Oksigen", title: "Menyediakan aerasi/surface agitation memadai", desc: "Merujuk ke I03 — mencegah ikan megap-megap di permukaan.", cfRule: 0.80 },
      { id: "IK07", target: "I03", cat: "Suhu", title: "Siap memakai heater/chiller jika suhu ruang fluktuatif", desc: "Merujuk ke I03 — menjaga imunitas ikan tropis/dingin.", cfRule: 0.85 },
      { id: "IK08", target: "I02", cat: "Pencahayaan", title: "Mengatur jadwal lampu 6–8 jam/hari", desc: "Merujuk ke I02 — menekan ledakan alga berlebih.", cfRule: 0.85 },
      { id: "IK09", target: "I01", cat: "Pakan", title: "Menghindari overfeeding & memvariasikan pakan", desc: "Merujuk ke I01 — menjaga kualitas air tetap jernih.", cfRule: 0.70 },
      { id: "IK10", target: "I01", cat: "Tutup Tank", title: "Memasang lid/penutup untuk spesies pelompat", desc: "Merujuk ke I01 — mencegah ikan loncat keluar.", cfRule: 0.70 },
      { id: "IK11", target: "I01", cat: "Kompatibilitas", title: "Memilih tankmate yang damai & seukuran", desc: "Merujuk ke I01 — mengurangi fin-nipping dan stres.", cfRule: 0.75 },
      { id: "IK12", target: "I02", cat: "Substrate", title: "Menyesuaikan pasir/kerikil dengan perilaku dasar", desc: "Merujuk ke I02 — aman untuk ikan pendasar/penggali.", cfRule: 0.75 },
      { id: "IK13", target: "I02", cat: "Dekorasi", title: "Menghindari ornamen tajam & tempat sembunyi cukup", desc: "Merujuk ke I02 — melindungi sirip dan memberi rasa aman.", cfRule: 0.75 },
      { id: "IK14", target: "I03", cat: "Karantina", title: "Menyediakan wadah karantina untuk ikan baru", desc: "Merujuk ke I03 — mencegah wabah parasit ke tank utama.", cfRule: 0.80 },
      { id: "IK15", target: "I03", cat: "Backup Daya", title: "Mempertimbangkan air pump baterai saat mati lampu", desc: "Merujuk ke I03 — menjaga suplai oksigen darurat.", cfRule: 0.75 },
      { id: "IK16", target: "I02", cat: "Lokasi", title: "Meletakkan tank jauh dari sinar matahari langsung", desc: "Merujuk ke I02 — menghindari overheat dan green water.", cfRule: 0.75 },
      { id: "IK17", target: "I02", cat: "Media Filter", title: "Membilas media biologis dengan air tank, bukan keran", desc: "Merujuk ke I02 — melindungi koloni bakteri baik.", cfRule: 0.80 },
      { id: "IK18", target: "I03", cat: "Observasi", title: "Cepat mengenali white spot, clamped fin & lesu", desc: "Merujuk ke I03 — penanganan dini lebih efektif.", cfRule: 0.80 },
      { id: "IK19", target: "I02", cat: "Listrik", title: "Siap menanggung konsumsi listrik pompa & lampu", desc: "Merujuk ke I02 — operasional berjalan 24/7.", cfRule: 0.65 },
      { id: "IK20", target: "I02", cat: "Log Perawatan", title: "Mencatat jadwal ganti air & kondisi ikan", desc: "Merujuk ke I02 — memudahkan evaluasi setup.", cfRule: 0.70 },
    ],
  },
  MAM: {
    name: "Mamalia",
    profileIds: ["M01", "M02", "M03"],
    criteria: [
      { id: "MK01", target: "M01", cat: "Suhu", title: "Ruangan bisa dijaga tetap sejuk dan berventilasi", desc: "Merujuk ke M01 — rentan heatstroke bila lembap & panas.", cfRule: 0.80 },
      { id: "MK02", target: "M03", cat: "Interaksi", title: "Siap meluangkan waktu handling & grooming rutin", desc: "Merujuk ke M03 — mendukung kesehatan mental dan bulu.", cfRule: 0.85 },
      { id: "MK03", target: "M02", cat: "Ruang", title: "Menyediakan area gerak/kandang luas sesuai ukuran", desc: "Merujuk ke M02 — mengurangi perilaku stereotip.", cfRule: 0.85 },
      { id: "MK04", target: "M01", cat: "Sanitasi", title: "Membersihkan litter box/alas secara rutin", desc: "Merujuk ke M01 — mengontrol bau amonia dan infeksi.", cfRule: 0.75 },
      { id: "MK05", target: "M02", cat: "Diet", title: "Menyediakan pakan & serat/hay terukur sesuai spesies", desc: "Merujuk ke M02 — menjaga pencernaan dan gigi.", cfRule: 0.80 },
      { id: "MK06", target: "M02", cat: "Keamanan", title: "Siap mengamankan kabel & jalur eksplorasi dalam rumah", desc: "Merujuk ke M02 — mencegah gigitan kabel saat free-roam.", cfRule: 0.80 },
      { id: "MK07", target: "M03", cat: "Grooming", title: "Siap menyisir bulu secara rutin untuk mencegah kusut", desc: "Merujuk ke M03 — khusus bulu panjang atau padat.", cfRule: 0.85 },
      { id: "MK08", target: "M01", cat: "Kebisingan", title: "Nyaman dengan aktivitas malam/senja (krepuskular/nokturnal)", desc: "Merujuk ke M01 — cocok untuk kamar/apartemen tenang.", cfRule: 0.75 },
      { id: "MK09", target: "M02", cat: "Enrichment", title: "Menyediakan puzzle feeder, terowongan, atau wheel aman", desc: "Merujuk ke M02 — menyalurkan energi berlebih.", cfRule: 0.80 },
      { id: "MK10", target: "M01", cat: "Alas Kandang", title: "Memilih bedding bebas debu dan tidak beracun", desc: "Merujuk ke M01 — melindungi saluran pernapasan.", cfRule: 0.75 },
      { id: "MK11", target: "M03", cat: "Kulit", title: "Memantau iritasi kulit, ketombe, atau rontok berlebih", desc: "Merujuk ke M03 — deteksi dini masalah dermatologis.", cfRule: 0.75 },
      { id: "MK12", target: "M03", cat: "Suhu Stabil", title: "Menghindari fluktuasi AC/panas ekstrem di area tidur", desc: "Merujuk ke M03 — menjaga kualitas coat dan imunitas.", cfRule: 0.80 },
      { id: "MK13", target: "M01", cat: "Hidup Mandiri", title: "Cocok dengan hewan soliter atau berpasangan terukur", desc: "Merujuk ke M01 — menghindari konflik teritorial.", cfRule: 0.70 },
      { id: "MK14", target: "M02", cat: "Pengawasan", title: "Mengawasi interaksi dengan anak kecil atau hewan lain", desc: "Merujuk ke M02 — mencegah jatuh atau gigitan stres.", cfRule: 0.75 },
      { id: "MK15", target: "M01", cat: "Bau & Ventilasi", title: "Memiliki exhaust/sirkulasi udara untuk kontrol aroma", desc: "Merujuk ke M01 — kenyamanan ruang tertutup.", cfRule: 0.70 },
      { id: "MK16", target: "M03", cat: "Jadwal Sisir", title: "Konsisten menjadwalkan perawatan bulu mingguan/harian", desc: "Merujuk ke M03 — mencegah hairball dan matting.", cfRule: 0.80 },
      { id: "MK17", target: "M02", cat: "Kesehatan Gigi", title: "Menyediakan chew toy/media asah gigi yang aman", desc: "Merujuk ke M02 — mencegah overgrowth gigi.", cfRule: 0.75 },
      { id: "MK18", target: "M03", cat: "Dokter Hewan", title: "Siap akses klinik/dokter hewan eksotis untuk cek rutin", desc: "Merujuk ke M03 — penanganan medis spesifik mamalia.", cfRule: 0.75 },
      { id: "MK19", target: "M01", cat: "Biaya Rutin", title: "Siap anggaran bulanan litter, pakan & suplemen", desc: "Merujuk ke M01 — keberlanjutan perawatan dasar.", cfRule: 0.70 },
      { id: "MK20", target: "M02", cat: "Ruang Cadangan", title: "Punya kandang karantina/travel carrier yang layak", desc: "Merujuk ke M02 — siap untuk vaksinasi atau darurat.", cfRule: 0.70 },
    ],
  },
  RPT: {
    name: "Reptil",
    profileIds: ["R01", "R02", "R03"],
    criteria: [
      { id: "RK01", target: "R01", cat: "Vertikal", title: "Menyiapkan terrarium tinggi dengan basking spot & UVB tepat", desc: "Merujuk ke R01 — reptil pemanjat/arboreal.", cfRule: 0.85 },
      { id: "RK02", target: "R01", cat: "Kelembapan", title: "Mampu menjaga misting stabil & gradien suhu vertikal", desc: "Merujuk ke R01 — kontrol kelembapan aktif.", cfRule: 0.75 },
      { id: "RK03", target: "R02", cat: "Suhu", title: "Siap memasang basking lamp, thermostat & substrat kering", desc: "Merujuk ke R02 — gradien arid/gurun.", cfRule: 0.85 },
      { id: "RK04", target: "R02", cat: "Suplemen", title: "Rutin dusting kalsium & hot hide yang aman", desc: "Merujuk ke R02 — setup dasar terkontrol.", cfRule: 0.75 },
      { id: "RK05", target: "R03", cat: "Ekosistem", title: "Siap merawat drainase berlapis, hygrometer akurat & UV terjadwal", desc: "Merujuk ke R03 — vivarium bioaktif lanjutan.", cfRule: 0.90 },
      { id: "RK06", target: "R03", cat: "Monitoring", title: "Nyaman mencatat rotasi UVB & pembersihan spot limbah", desc: "Merujuk ke R03 — pemeliharaan mikroklimat.", cfRule: 0.80 },
      { id: "RK07", target: "R01", cat: "Cabang & Foliage", title: "Menyediakan perch, tanaman aman & tempat berteduh atas", desc: "Merujuk ke R01 — mengurangi stres ruang terbuka.", cfRule: 0.75 },
      { id: "RK08", target: "R02", cat: "Gradien Panas", title: "Memisahkan sisi hangat dan sisi dingin secara terukur", desc: "Merujuk ke R02 — termoregulasi dasar ektoterm.", cfRule: 0.80 },
      { id: "RK09", target: "R03", cat: "Cleanup Crew", title: "Siap mengelola springtail/isopod pada substrat bioaktif", desc: "Merujuk ke R03 — daur ulang limbah alami.", cfRule: 0.80 },
      { id: "RK10", target: "R01", cat: "Air Minum", title: "Mengganti air/dripper secara rutin agar tidak berjamur", desc: "Merujuk ke R01 — hidrasi reptil arboreal.", cfRule: 0.75 },
      { id: "RK11", target: "R02", cat: "Pakan Serangga", title: "Nyaman menyimpan & gut-loading jangkrik/ulat/dubia", desc: "Merujuk ke R02 — nutrisi insektivora/omnivora.", cfRule: 0.75 },
      { id: "RK12", target: "R03", cat: "Ventilasi Mikro", title: "Menyeimbangkan aliran udara agar tidak pengap atau kering", desc: "Merujuk ke R03 — mencegah infeksi pernapasan.", cfRule: 0.80 },
      { id: "RK13", target: "R01", cat: "UVB Replacement", title: "Mengganti lampu UVB tiap 6–12 bulan sesuai spesifikasi", desc: "Merujuk ke R01 — mencegah MBD (metabolic bone disease).", cfRule: 0.85 },
      { id: "RK14", target: "R02", cat: "Hindari Heat Rock", title: "Menghindari batu pemanas murah tanpa thermostat", desc: "Merujuk ke R02 — mencegah luka bakar perut.", cfRule: 0.80 },
      { id: "RK15", target: "R03", cat: "Kualitas Air Spray", title: "Memakai air RO/filter untuk misting agar bebas kerak", desc: "Merujuk ke R03 — menjaga kaca & daun tetap bersih.", cfRule: 0.70 },
      { id: "RK16", target: "R01", cat: "Handling Terukur", title: "Membatasi durasi keluar kandang agar suhu tubuh terjaga", desc: "Merujuk ke R01 — keamanan saat interaksi.", cfRule: 0.75 },
      { id: "RK17", target: "R02", cat: "Shedding Box", title: "Menyediakan humid hide saat masa ganti kulit (shedding)", desc: "Merujuk ke R02 — mencegah stuck shed di jari/ekor.", cfRule: 0.80 },
      { id: "RK18", target: "R03", cat: "Pencahayaan LED", title: "Mengatur fotoperiod lampu tanam & UV secara otomatis", desc: "Merujuk ke R03 — stabilitas ekosistem.", cfRule: 0.75 },
      { id: "RK19", target: "R02", cat: "Termometer Digital", title: "Memakai probe/IR gun, bukan termometer analog murah", desc: "Merujuk ke R02 — akurasi pembacaan suhu.", cfRule: 0.75 },
      { id: "RK20", target: "R03", cat: "Biaya Setup Awal", title: "Siap investasi enclosure, media & sensor di awal", desc: "Merujuk ke R03 — kesiapan sistem bioaktif.", cfRule: 0.80 },
    ],
  },
};


const state = {
  route: "beranda",
  species: "BRG",
  answers: {},
  lastResult: null,
};

function getOwnerInput() {
  return (
    document.getElementById("owner-name") ||
    document.getElementById("namaPemilik") ||
    document.querySelector('input[name="nama_pemilik"]')
  );
}

function getSpeciesSelect() {
  return document.getElementById("species-select") || document.getElementById("pilihSpesies");
}

function getCountEl() {
  return document.getElementById("active-count") || document.getElementById("aktifCount");
}

function getTopCta() {
  return document.getElementById("topbar-cta") || document.getElementById("topAction");
}

function buildImageCandidates(rawImg, name, speciesCode, extraText = "") {
  const cleanFile = String(rawImg || "")
    .split("/")
    .pop()
    .replace(/\.(jpg|jpeg|png|webp)$/i, "");

  const slug = String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const extraSlug = String(extraText || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const bases = Array.from(new Set([cleanFile, slug, extraSlug].filter(Boolean)));
  const folders = ["asset/hewan", "asset/img", "asset", "assets/img"];
  const exts = ["jpg", "jpeg", "png", "webp"];

  const candidates = [];
  if (rawImg) candidates.push(rawImg);

  for (const folder of folders) {
    for (const base of bases) {
      for (const ext of exts) {
        candidates.push(`${folder}/${base}.${ext}`);
      }
    }
  }

  candidates.push(buatSvgPlaceholder(name, speciesCode));
  return Array.from(new Set(candidates));
}


function handleSpecimenError(imgEl) {
  const queue = JSON.parse(imgEl.dataset.candidates || "[]");
  const nextIndex = Number(imgEl.dataset.idx || "0") + 1;

  if (nextIndex < queue.length) {
    imgEl.dataset.idx = String(nextIndex);
    imgEl.src = queue[nextIndex];
    const caption = imgEl.closest(".specimen-card")?.querySelector(".specimen-slot");
    if (caption) {
      caption.textContent = queue[nextIndex].startsWith("data:")
        ? "Fallback SVG"
        : `Sumber: ${queue[nextIndex]}`;
    }
  }
}

function renderSpecimenGrid(specimens, speciesCode) {
  return specimens
    .map((s) => {
      const candidates = buildImageCandidates(s.img, s.name, speciesCode);
      const firstSrc = candidates[0];
      const encoded = JSON.stringify(candidates).replace(/"/g, "&quot;");

      return `
        <div class="specimen-card">
          <img
            src="${firstSrc}"
            alt="${s.name}"
            class="specimen-thumb"
            loading="lazy"
            data-idx="0"
            data-candidates="${encoded}"
            onerror="handleSpecimenError(this)"
          />
          <div class="specimen-body">
            <strong>${s.name}</strong>
            <small class="specimen-slot">Slot: ${firstSrc}</small>
          </div>
        </div>
      `;
    })
    .join("");
}

function navigate(route) {
  state.route = route;

  document.querySelectorAll(".view").forEach((v) => {
    v.classList.remove("is-active");
    v.classList.remove("active");
  });

  const targetView =
    document.getElementById(`view-${route}`) ||
    document.getElementById(route);
  if (targetView) {
    targetView.classList.add("is-active");
    targetView.classList.add("active");
  }

  document.querySelectorAll(".nav-link, .nav-links button").forEach((btn) => {
    const r = btn.dataset.route || btn.dataset.go;
    btn.classList.toggle("is-active", r === route);
    btn.classList.toggle("active", r === route);
  });

  const cta = getTopCta();
  if (cta) {
    if (route === "konsultasi") {
      cta.textContent = "Beranda";
      cta.dataset.route = "beranda";
      cta.dataset.go = "beranda";
    } else if (route === "hasil") {
      cta.textContent = "Konsultasi Ulang";
      cta.dataset.route = "konsultasi";
      cta.dataset.go = "konsultasi";
    } else {
      cta.textContent = "Mulai Konsultasi";
      cta.dataset.route = "konsultasi";
      cta.dataset.go = "konsultasi";
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCriteria() {
  const listEl = document.getElementById("criteria-list") || document.getElementById("critColumn");
  if (!listEl) return;

  const speciesData = DATA[state.species];
  const currentAnswers = state.answers[state.species] || {};

  listEl.innerHTML = speciesData.criteria
    .map((c) => {
      const selected = currentAnswers[c.id] ?? 0;
      const buttons = SCALE_OPTIONS.map((opt) => {
        const isSel = selected === opt.value;
        return `<button type="button" class="scale-btn ${isSel ? "is-selected" : ""}" data-id="${c.id}" data-val="${opt.value}" aria-pressed="${isSel}">${opt.label}</button>`;
      }).join("");

      return `
        <article class="card criteria-card ${selected > 0 ? "active-row" : ""}">
          <div>
            <span class="badge-soft">${c.cat} • ${c.id} → ${c.target}</span>
            <h3>${c.title}</h3>
            <p class="muted">${c.desc}</p>
          </div>
          <div class="scale-group">${buttons}</div>
        </article>
      `;
    })
    .join("");

  updateActiveCount();
}

function updateActiveCount() {
  const countEl = getCountEl();
  if (!countEl) return;
  const current = state.answers[state.species] || {};
  const count = Object.values(current).filter((v) => v > 0).length;
  countEl.textContent = String(count);
}

function combineCF(values) {
  return values.reduce((acc, cf) => acc + cf * (1 - acc), 0);
}

function forceResetAll({ resetAllSpecies = true, clearOwner = true, clearResult = false } = {}) {
  if (resetAllSpecies) {
    state.answers = {};
  } else {
    state.answers[state.species] = {};
  }

  if (clearResult) {
    state.lastResult = null;
  }

  const form = document.querySelector("#view-konsultasi form, #consultForm");
  if (form) form.reset();

  const ownerInput = getOwnerInput();
  if (clearOwner && ownerInput) ownerInput.value = "";

  document.querySelectorAll('#view-konsultasi input[type="radio"]').forEach((r) => {
    r.checked = r.value === "0";
  });

  document.querySelectorAll("#view-konsultasi .scale-btn").forEach((btn) => {
    const isZero = Number(btn.dataset.val) === 0;
    btn.classList.toggle("is-selected", isZero);
    btn.setAttribute("aria-pressed", String(isZero));
  });

  document.querySelectorAll("#view-konsultasi .crit-card, #view-konsultasi .criteria-card").forEach((card) => {
    card.classList.remove("active-row");
  });

  renderCriteria();
}

function calculateResult() {
  const sp = DATA[state.species];
  const ans = state.answers[state.species] || {};
  const ownerInput = getOwnerInput();
  const ownerName = ownerInput ? ownerInput.value.trim() : "";

  const buckets = {};
  for (const pid of sp.profileIds) {
    buckets[pid] = { values: [], factors: [] };
  }

  for (const c of sp.criteria) {
    const userVal = ans[c.id] ?? 0;
    if (userVal <= 0) continue;
    const cfItem = Number((c.cfRule * userVal).toFixed(3));
    const target = buckets[c.target] ? c.target : sp.profileIds[0];
    buckets[target].values.push(cfItem);
    buckets[target].factors.push({ ...c, userVal, cfItem });
  }

  const ranked = Object.entries(buckets)
    .map(([pid, b]) => {
      if (b.values.length === 0) return null;
      const combined = combineCF(b.values);
      return {
        profile: PROFILES[pid],
        combined,
        cfPercent: (combined * 100).toFixed(1),
        cfBar: Math.min(100, Math.max(5, combined * 100)),
        factors: b.factors.sort((a, b2) => b2.cfItem - a.cfItem),
        activeCount: b.factors.length,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.combined - a.combined);

  if (ranked.length === 0) {
    state.lastResult = null;
  } else {
    const top = ranked[0];
    state.lastResult = {
      speciesCode: state.species,
      speciesName: sp.name,
      ownerName,
      profile: top.profile,
      cfPercent: top.cfPercent,
      cfBar: top.cfBar,
      factors: top.factors.slice(0, 5),
      activeCount: top.activeCount,
      alternatives: ranked.slice(1),
    };
  }

  forceResetAll({ resetAllSpecies: true, clearOwner: true, clearResult: false });
  renderResult();
  navigate("hasil");
}

function renderResult() {
  const emptyEl = document.getElementById("result-empty") || document.getElementById("hasilEmpty");
  const contentEl = document.getElementById("result-content") || document.getElementById("hasilContent");
  if (!emptyEl || !contentEl) return;

  if (!state.lastResult) {
    emptyEl.classList.remove("is-hidden");
    emptyEl.classList.remove("hidden");
    contentEl.classList.add("is-hidden");
    contentEl.classList.add("hidden");
    return;
  }

  emptyEl.classList.add("is-hidden");
  emptyEl.classList.add("hidden");
  contentEl.classList.remove("is-hidden");
  contentEl.classList.remove("hidden");

  const r = state.lastResult;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("res-species-badge", `${r.speciesName} • ${r.profile.id}`);
  setText("res-profile-title", r.profile.title);
  setText("res-profile-sub", r.profile.subtitle);
  setText("res-cf-percent", `${r.cfPercent}%`);

  const barEl = document.getElementById("res-cf-bar");
  if (barEl) barEl.style.width = `${r.cfBar}%`;

  setText("res-examples", r.profile.examples);
  setText("res-needs", r.profile.needs);
  setText("res-advice", r.profile.advice);

  const ownerNote = r.ownerName ? ` untuk ${r.ownerName}` : "";
  setText(
    "res-explanation",
    `Berdasarkan perhitungan Certainty Factor pada kelompok ${r.speciesName}${ownerNote}, profil ${r.profile.id} — ${r.profile.title} memperoleh tingkat keyakinan ${r.cfPercent}% dari ${r.activeCount} aturan kriteria yang aktif. ${r.profile.summary}`
  );

  const factorsEl = document.getElementById("res-factors");
  if (factorsEl) {
    factorsEl.innerHTML = r.factors
      .map(
        (f) => `
          <div class="factor-item">
            <small>${f.cat.toUpperCase()} • ${f.id} (CF ITEM: ${f.cfItem})</small>
            <span>${f.title} — bobot pilihanmu ${f.userVal}.</span>
          </div>
        `
      )
      .join("");
  }

  const gridEl = document.getElementById("specimen-grid") || document.getElementById("specimenGrid");
  if (gridEl) {
    gridEl.innerHTML = renderSpecimenGrid(r.profile.specimens, r.speciesCode);
  }
}

// Event delegation tunggal (aman walau tombol di-render ulang)
document.addEventListener("click", (e) => {
  const topCtaBtn = e.target.closest("#topbar-cta, #topAction");
  if (topCtaBtn) {
    const label = topCtaBtn.textContent.trim().toLowerCase();
    const route = topCtaBtn.dataset.route || topCtaBtn.dataset.go || "konsultasi";
    e.preventDefault();

    if (label === "konsultasi ulang") {
      forceResetAll({ resetAllSpecies: true, clearOwner: true, clearResult: true });
      renderResult();
    }
    navigate(route);
    return;
  }

  const hitungBtn = e.target.closest("#btn-hitung, #btnHitung, #btn-calc, [data-action='hitung']");
  if (hitungBtn) {
    e.preventDefault();
    calculateResult();
    return;
  }

  const resetBtn = e.target.closest("#btn-reset, #btnReset, [data-action='reset']");
  if (resetBtn) {
    e.preventDefault();
    forceResetAll({ resetAllSpecies: false, clearOwner: false, clearResult: true });
    renderResult();
    return;
  }

  const speciesBtn = e.target.closest("[data-select-species]");
  if (speciesBtn) {
    state.species = speciesBtn.dataset.selectSpecies;
    const select = getSpeciesSelect();
    if (select) select.value = state.species;
    renderCriteria();
    navigate("konsultasi");
    return;
  }

  const scaleBtn = e.target.closest(".scale-btn");
  if (scaleBtn) {
    const id = scaleBtn.dataset.id;
    const val = Number(scaleBtn.dataset.val);
    state.answers[state.species] = state.answers[state.species] || {};
    state.answers[state.species][id] = val;
    renderCriteria();
    return;
  }

  const routeBtn = e.target.closest("[data-route], [data-go]");
  if (routeBtn) {
    const route = routeBtn.dataset.route || routeBtn.dataset.go;
    if (route === "hasil") renderResult();
    navigate(route);
  }
});

const speciesSelect = getSpeciesSelect();
if (speciesSelect) {
  speciesSelect.addEventListener("change", (e) => {
    state.species = e.target.value;
    renderCriteria();
  });
}

const consultForm = document.querySelector("#view-konsultasi form, #consultForm");
if (consultForm) {
  consultForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateResult();
  });
}

// Init
renderCriteria();
renderResult();
