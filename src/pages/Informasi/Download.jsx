import "./Download.css";

const dokumenDownload = [
  {
    id: 1,
    kategori: "Peraturan",
    nama: "Peraturan Gubernur tentang Kedudukan dan Tugas DISPORA",
    tahun: "2024",
  },
  {
    id: 2,
    kategori: "Formulir",
    nama: "Formulir Permohonan Informasi Publik",
    tahun: "2023",
  },
  {
    id: 3,
    kategori: "Laporan",
    nama: "Laporan Kinerja (LAKIP) DISPORA Provinsi Sumatera Barat",
    tahun: "2023",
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

function Download() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">Informasi</p>
        <h1 className="subpage-hero-title">Pusat Unduhan Dokumen</h1>
        <p className="subpage-hero-sub">
          Kumpulan dokumen penting DISPORA yang dapat diunduh oleh masyarakat,
          seperti peraturan, formulir layanan, dan laporan kinerja.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Daftar Dokumen</h2>
          <p className="subpage-section-subtitle">
            Dokumen berikut disediakan dalam format digital. Tautan unduhan
            dapat dihubungkan dengan sistem dokumen yang sebenarnya.
          </p>
          <div className="download-table">
            <div className="download-table-head">
              <span>Nama Dokumen</span>
              <span>Kategori</span>
              <span>Tahun</span>
              <span>Aksi</span>
            </div>
            {dokumenDownload.map((item) => (
              <div key={item.id} className="download-table-row">
                <span className="download-doc-name">{item.nama}</span>
                <span className="download-doc-cat">{item.kategori}</span>
                <span className="download-doc-year">{item.tahun}</span>
                <span>
                  <button className="download-btn" type="button">
                    Unduh
                  </button>
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Download;