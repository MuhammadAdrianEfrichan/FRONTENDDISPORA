import "./InformasiBerkala.css";

const kelompokInformasi = [
  {
    id: 1,
    judul: "Profil dan Kelembagaan",
    deskripsi:
      "Struktur organisasi, tugas dan fungsi, visi misi, serta data pejabat struktural di lingkungan DISPORA.",
  },
  {
    id: 2,
    judul: "Perencanaan dan Anggaran",
    deskripsi:
      "Dokumen rencana kerja tahunan, indikator kinerja utama, dan ringkasan anggaran program/kegiatan.",
  },
  {
    id: 3,
    judul: "Laporan Kinerja",
    deskripsi:
      "Laporan akuntabilitas kinerja instansi pemerintah (LAKIP), laporan realisasi anggaran, dan laporan program strategis.",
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

function InformasiBerkala() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Informasi Berkala</h1>
        <p className="subpage-hero-sub">
          Informasi yang wajib disediakan dan diumumkan secara rutin oleh
          DISPORA sebagai bentuk transparansi dan akuntabilitas publik.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Kelompok Informasi Berkala</h2>
          <p className="subpage-section-subtitle">
            Informasi berikut disajikan secara berkala melalui laman resmi
            DISPORA maupun media informasi lainnya.
          </p>
          <div className="subpage-card-grid">
            {kelompokInformasi.map((item) => (
              <article key={item.id} className="subpage-card">
                <p className="subpage-card-kicker">Kategori</p>
                <h3 className="subpage-card-title">{item.judul}</h3>
                <p className="subpage-card-text">{item.deskripsi}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Ringkasan Media Publikasi</h2>
          <div className="subpage-info-grid">
            <div>
              <p className="subpage-info-row-label">Website Resmi</p>
              <p className="subpage-info-row-value">
                dispora.sumbarprov.go.id
              </p>
            </div>
            <div>
              <p className="subpage-info-row-label">Papan Pengumuman</p>
              <p className="subpage-info-row-value">
                Terpasang di area layanan utama kantor DISPORA.
              </p>
            </div>
            <div>
              <p className="subpage-info-row-label">Media Sosial</p>
              <p className="subpage-info-row-value">
                Akun resmi DISPORA pada platform media sosial yang aktif.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default InformasiBerkala;