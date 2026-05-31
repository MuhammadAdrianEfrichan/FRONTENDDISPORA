import "./KeberatanInformasi.css";

const alasanKeberatan = [
  "Permohonan informasi publik ditolak seluruhnya atau sebagian.",
  "Informasi publik yang diminta tidak disediakan sebagaimana dimohonkan.",
  "Tidak dipenuhinya permohonan informasi dalam jangka waktu yang ditentukan.",
  "Pengenaan biaya yang tidak wajar terhadap layanan informasi publik.",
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

function KeberatanInformasi() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Keberatan Atas Layanan Informasi</h1>
        <p className="subpage-hero-sub">
          Mekanisme pengajuan keberatan bagi pemohon informasi publik yang
          merasa haknya belum terlayani dengan baik.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Alasan Pengajuan Keberatan</h2>
          <p className="subpage-section-subtitle">
            Pemohon dapat mengajukan keberatan secara tertulis kepada Atasan
            PPID berdasarkan alasan‑alasan berikut.
          </p>
          <ul className="subpage-list">
            {alasanKeberatan.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Ringkasan Tata Cara</h2>
          <div className="subpage-card-grid">
            <article className="subpage-card">
              <p className="subpage-card-kicker">Formulir</p>
              <h3 className="subpage-card-title">Pengisian Keberatan</h3>
              <p className="subpage-card-text">
                Pemohon mengisi formulir keberatan yang tersedia di layanan
                PPID atau mengunduhnya melalui laman resmi DISPORA, dengan
                mencantumkan alasan keberatan secara jelas.
              </p>
            </article>
            <article className="subpage-card">
              <p className="subpage-card-kicker">Registrasi</p>
              <h3 className="subpage-card-title">Pencatatan oleh Petugas</h3>
              <p className="subpage-card-text">
                Petugas PPID mencatat keberatan ke dalam register keberatan dan
                memberikan tanda terima kepada pemohon sebagai bukti pengajuan.
              </p>
            </article>
            <article className="subpage-card">
              <p className="subpage-card-kicker">Tanggapan</p>
              <h3 className="subpage-card-title">Jawaban Atasan PPID</h3>
              <p className="subpage-card-text">
                Atasan PPID memberikan tanggapan tertulis dalam jangka waktu
                yang diatur dalam peraturan, berisi keputusan menerima atau
                menolak keberatan disertai alasan.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

export default KeberatanInformasi;