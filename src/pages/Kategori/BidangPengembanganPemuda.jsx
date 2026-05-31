import "./BidangPengembanganPemuda.css";

const programPengembangan = [
  {
    id: 1,
    judul: "Pengembangan Kapasitas Pemuda",
    deskripsi:
      "Pelatihan kepemimpinan, kewirausahaan, dan soft skill untuk meningkatkan kapasitas pemuda di berbagai kabupaten/kota.",
  },
  {
    id: 2,
    judul: "Program Magang dan Praktik Lapangan",
    deskripsi:
      "Fasilitasi kesempatan magang di instansi pemerintah maupun dunia usaha bagi pemuda Sumatera Barat.",
  },
  {
    id: 3,
    judul: "Inovasi & Kreativitas Pemuda",
    deskripsi:
      "Dukungan terhadap komunitas kreatif, start‑up pemuda, serta ajang inovasi untuk mendorong ide dan karya baru.",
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

function BidangPengembanganPemuda() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">Bidang</p>
        <h1 className="subpage-hero-title">Bidang Pengembangan Pemuda</h1>
        <p className="subpage-hero-sub">
          Bidang yang berfokus pada peningkatan kapasitas, kompetensi, dan
          daya saing pemuda Sumatera Barat melalui berbagai program terarah.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Ruang Lingkup Pengembangan</h2>
          <p className="subpage-section-subtitle">
            Kegiatan Bidang Pengembangan Pemuda mencakup fasilitasi pelatihan,
            kemitraan lintas sektor, hingga pendampingan berkelanjutan.
          </p>
          <ul className="subpage-list">
            <li>
              Merancang kurikulum pelatihan pemuda sesuai kebutuhan dunia kerja
              dan tantangan zaman.
            </li>
            <li>
              Menjalin kemitraan dengan perguruan tinggi, dunia usaha, dan
              komunitas untuk mendukung program pengembangan pemuda.
            </li>
            <li>
              Menyediakan ruang belajar, forum diskusi, dan jejaring bagi
              organisasi kepemudaan.
            </li>
            <li>
              Melakukan monitoring dan evaluasi terhadap outcome program
              pengembangan pemuda di daerah.
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Program Pengembangan Utama</h2>
          <p className="subpage-section-subtitle">
            Contoh program yang dijalankan secara rutin oleh Bidang Pengembangan
            Pemuda.
          </p>
          <div className="subpage-card-grid">
            {programPengembangan.map((item) => (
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

export default BidangPengembanganPemuda;