import "./UPTD_PPLP.css";

const layananUPTD = [
  {
    id: 1,
    judul: "Pusat Pendidikan dan Latihan Pelajar (PPLP)",
    deskripsi:
      "Fasilitas pembinaan atlet pelajar berprestasi yang menggabungkan program pendidikan formal dengan latihan intensif.",
  },
  {
    id: 2,
    judul: "Pengelolaan Asrama dan Fasilitas Latihan",
    deskripsi:
      "Pengelolaan asrama, lapangan, dan sarana pendukung lain bagi atlet binaan DISPORA Sumatera Barat.",
  },
  {
    id: 3,
    judul: "Koordinasi dengan Sekolah dan Klub",
    deskripsi:
      "Sinergi dengan sekolah, klub olahraga, dan induk organisasi cabang olahraga untuk memastikan pembinaan berjenjang.",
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

function UPTD_PPLP() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">Unit Pelaksana Teknis</p>
        <h1 className="subpage-hero-title">UPTD PPLP DISPORA Sumbar</h1>
        <p className="subpage-hero-sub">
          UPTD yang mengelola pusat pendidikan dan latihan pelajar sebagai
          wadah pembinaan atlet muda berprestasi di Sumatera Barat.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Peran dan Fungsi UPTD PPLP</h2>
          <p className="subpage-section-subtitle">
            UPTD PPLP menjadi garda terdepan pembinaan atlet pelajar melalui
            pendekatan holistik yang menggabungkan pendidikan, karakter, dan
            prestasi olahraga.
          </p>
          <ul className="subpage-list">
            <li>
              Menyediakan lingkungan latihan yang terukur, terarah, dan
              berkesinambungan bagi atlet pelajar.
            </li>
            <li>
              Memastikan keseimbangan antara pendidikan formal dan jadwal
              latihan atlet.
            </li>
            <li>
              Mengembangkan program gizi, kesehatan, dan psikologi olahraga
              bagi atlet binaan.
            </li>
            <li>
              Menjadi pusat koordinasi pelaksanaan kompetisi internal dan
              uji tanding bagi atlet PPLP.
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Layanan Utama UPTD</h2>
          <p className="subpage-section-subtitle">
            Layanan yang diberikan kepada atlet, pelatih, dan pemangku
            kepentingan terkait.
          </p>
          <div className="subpage-card-grid">
            {layananUPTD.map((item) => (
              <article key={item.id} className="subpage-card">
                <p className="subpage-card-kicker">Layanan</p>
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

export default UPTD_PPLP;