import "./PermohonanInformasi.css";

const langkahPermohonan = [
  "Pemohon mengisi formulir permohonan informasi secara lengkap dan jelas.",
  "Petugas PPID memeriksa kelengkapan formulir dan memberikan tanda terima.",
  "PPID menelusuri dan menyiapkan informasi yang diminta sesuai ketentuan.",
  "Informasi disampaikan kepada pemohon dalam jangka waktu sesuai peraturan, atau diberikan penjelasan apabila informasi tidak dapat diberikan.",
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

function PermohonanInformasi() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Permohonan Informasi Publik</h1>
        <p className="subpage-hero-sub">
          Tata cara dan ketentuan bagi masyarakat yang ingin mengajukan
          permohonan informasi publik ke Dinas Pemuda dan Olahraga Provinsi
          Sumatera Barat.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Langkah Permohonan Informasi</h2>
          <p className="subpage-section-subtitle">
            Alur singkat permohonan informasi publik melalui PPID DISPORA.
          </p>
          <ul className="subpage-list">
            {langkahPermohonan.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Ringkasan Persyaratan</h2>
          <div className="subpage-card-grid">
            <article className="subpage-card">
              <p className="subpage-card-kicker">Identitas Pemohon</p>
              <h3 className="subpage-card-title">Data Pribadi</h3>
              <p className="subpage-card-text">
                Nama lengkap, alamat, kontak yang dapat dihubungi, serta fotokopi
                identitas (KTP/SIM/Paspor) bagi pemohon perorangan, atau profil
                singkat lembaga bagi pemohon badan hukum.
              </p>
            </article>
            <article className="subpage-card">
              <p className="subpage-card-kicker">Rincian Informasi</p>
              <h3 className="subpage-card-title">Jenis Informasi Diminta</h3>
              <p className="subpage-card-text">
                Uraian singkat mengenai informasi yang diminta, periode waktu,
                serta tujuan penggunaan informasi agar proses penelusuran lebih
                cepat dan tepat.
              </p>
            </article>
            <article className="subpage-card">
              <p className="subpage-card-kicker">Media Penyampaian</p>
              <h3 className="subpage-card-title">Cara Menerima Informasi</h3>
              <p className="subpage-card-text">
                Pemohon dapat memilih menerima informasi secara langsung,
                salinan fisik, atau salinan elektronik sesuai ketersediaan dan
                ketentuan yang berlaku.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PermohonanInformasi;