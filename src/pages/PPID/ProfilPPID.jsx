import "./ProfilPPID.css";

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

function ProfilPPID() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Profil Pejabat Pengelola Informasi dan Dokumentasi</h1>
        <p className="subpage-hero-sub">
          Gambaran singkat mengenai kedudukan, tugas, dan fungsi PPID pada
          Dinas Pemuda dan Olahraga Provinsi Sumatera Barat.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Kedudukan PPID</h2>
          <p className="subpage-section-subtitle">
            PPID DISPORA merupakan pejabat yang ditunjuk oleh Kepala Dinas
            untuk mengelola layanan informasi publik di lingkungan DISPORA.
          </p>
          <div className="subpage-card-grid">
            <article className="subpage-card">
              <p className="subpage-card-kicker">Landasan</p>
              <h3 className="subpage-card-title">Dasar Hukum</h3>
              <p className="subpage-card-text">
                Pembentukan PPID berpedoman pada Undang‑Undang Nomor 14 Tahun
                2008 tentang Keterbukaan Informasi Publik dan peraturan
                pelaksanaannya di tingkat pusat maupun daerah.
              </p>
            </article>
            <article className="subpage-card">
              <p className="subpage-card-kicker">Struktur</p>
              <h3 className="subpage-card-title">Posisi di DISPORA</h3>
              <p className="subpage-card-text">
                PPID berada di bawah dan bertanggung jawab langsung kepada
                Kepala Dinas, serta berkoordinasi dengan bidang dan UPTD
                terkait dalam pengelolaan data dan informasi.
              </p>
            </article>
          </div>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Tugas Utama PPID</h2>
          <ul className="subpage-list">
            <li>
              Menghimpun, mengelola, dan mendokumentasikan informasi publik di
              lingkungan DISPORA.
            </li>
            <li>
              Menyediakan informasi publik yang dapat diakses masyarakat
              melalui berbagai media layanan.
            </li>
            <li>
              Memberikan layanan permohonan informasi dan menyiapkan tanggapan
              atas keberatan informasi publik.
            </li>
            <li>
              Melakukan koordinasi dengan PPID Pembantu di masing‑masing bidang
              dan UPTD.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default ProfilPPID;