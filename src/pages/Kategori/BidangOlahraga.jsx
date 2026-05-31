import "./BidangOlahraga.css";

const programOlahraga = [
  {
    id: 1,
    judul: "Pembinaan Olahraga Pelajar",
    deskripsi:
      "Program pembinaan cabang olahraga prioritas bagi pelajar melalui pusat pendidikan dan pelatihan, kompetisi berjenjang, serta pemantauan talenta muda.",
  },
  {
    id: 2,
    judul: "Penyelenggaraan Event dan Kejuaraan",
    deskripsi:
      "Koordinasi dan pelaksanaan kejuaraan olahraga tingkat daerah hingga nasional untuk mendorong prestasi atlet Sumatera Barat.",
  },
  {
    id: 3,
    judul: "Pengembangan Sarana dan Prasarana",
    deskripsi:
      "Perencanaan dan pemeliharaan fasilitas olahraga milik pemerintah provinsi agar layak digunakan masyarakat dan atlet.",
  },
];

function HeroDeco() {
  return (
    <svg
      width="220"
      height="130"
      viewBox="0 0 220 130"
      fill="none"
      className="subpage-hero-deco"
    >
      <path
        d="M10 65 Q40 10 85 42 Q130 74 108 108 Q86 142 62 118 Q38 94 72 74 Q106 54 136 76 Q166 98 154 118 Q142 138 174 106 Q206 74 214 52"
        stroke="#c87941"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M32 85 Q54 44 84 64 Q114 84 102 116"
        stroke="#c87941"
        strokeWidth="0.7"
        fill="none"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="10" cy="65" r="2.5" fill="#c87941" opacity="0.6" />
      <circle cx="214" cy="52" r="2" fill="#c87941" opacity="0.4" />
    </svg>
  );
}

function BidangOlahraga() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">Bidang</p>
        <h1 className="subpage-hero-title">Bidang Olahraga</h1>
        <p className="subpage-hero-sub">
          Bidang yang bertanggung jawab atas pembinaan, pengembangan, dan
          peningkatan prestasi olahraga di Provinsi Sumatera Barat.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Tugas Pokok dan Fungsi</h2>
          <p className="subpage-section-subtitle">
            Bidang Olahraga melaksanakan perumusan dan pelaksanaan kebijakan
            teknis di bidang keolahragaan, meliputi olahraga pendidikan,
            olahraga rekreasi, dan olahraga prestasi.
          </p>
          <ul className="subpage-list">
            <li>
              Menyusun rencana program dan kegiatan pembinaan olahraga tingkat
              provinsi.
            </li>
            <li>
              Melaksanakan pembinaan dan pengembangan olahraga prestasi bersama
              cabang olahraga serta pemangku kepentingan terkait.
            </li>
            <li>
              Mengkoordinasikan penyelenggaraan kejuaraan olahraga tingkat
              daerah, nasional, dan event lainnya.
            </li>
            <li>
              Mengelola dan mengoptimalkan pemanfaatan sarana serta prasarana
              olahraga milik pemerintah provinsi.
            </li>
            <li>
              Menyusun laporan, evaluasi, dan rekomendasi kebijakan bidang
              keolahragaan secara berkala.
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Program Unggulan</h2>
          <p className="subpage-section-subtitle">
            Beberapa program yang menjadi fokus utama Bidang Olahraga DISPORA
            Sumatera Barat.
          </p>
          <div className="subpage-card-grid">
            {programOlahraga.map((item) => (
              <article key={item.id} className="subpage-card">
                <p className="subpage-card-kicker">Program</p>
                <h3 className="subpage-card-title">{item.judul}</h3>
                <p className="subpage-card-text">{item.deskripsi}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default BidangOlahraga;