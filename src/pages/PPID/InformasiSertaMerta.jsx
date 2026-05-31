import "./InformasiSertaMerta.css";

const contohInformasi = [
  {
    id: 1,
    judul: "Pengumuman Penutupan Sementara Fasilitas Olahraga",
    deskripsi:
      "Informasi segera kepada masyarakat terkait penutupan sementara fasilitas olahraga karena kondisi darurat atau perbaikan mendesak.",
  },
  {
    id: 2,
    judul: "Perubahan Jadwal Kegiatan Besar",
    deskripsi:
      "Pemberitahuan sewaktu‑waktu mengenai perubahan jadwal event olahraga atau kepemudaan skala besar yang melibatkan banyak peserta.",
  },
  {
    id: 3,
    judul: "Informasi Kebencanaan yang Terkait Kegiatan DISPORA",
    deskripsi:
      "Rilis cepat mengenai penyesuaian kegiatan ketika terjadi bencana alam atau kondisi darurat lainnya di wilayah Sumatera Barat.",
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

function InformasiSertaMerta() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Informasi Serta Merta</h1>
        <p className="subpage-hero-sub">
          Informasi yang wajib diumumkan seketika kepada masyarakat karena
          dapat mengancam hajat hidup orang banyak atau ketertiban umum.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Kriteria Informasi Serta Merta</h2>
          <p className="subpage-section-subtitle">
            Mengacu pada Undang‑Undang Keterbukaan Informasi Publik, informasi
            serta merta memiliki karakteristik sebagai berikut.
          </p>
          <ul className="subpage-list">
            <li>
              Informasi yang menyangkut keselamatan dan keamanan masyarakat
              luas.
            </li>
            <li>
              Informasi yang dapat mencegah kerugian yang lebih besar apabila
              segera diketahui publik.
            </li>
            <li>
              Informasi yang terkait kondisi darurat atau kejadian luar biasa
              di lingkungan kerja DISPORA.
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">
            Contoh Informasi Serta Merta di DISPORA
          </h2>
          <div className="subpage-card-grid">
            {contohInformasi.map((item) => (
              <article key={item.id} className="subpage-card">
                <p className="subpage-card-kicker">Contoh</p>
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

export default InformasiSertaMerta;