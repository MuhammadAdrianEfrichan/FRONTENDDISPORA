import "./Maklumat.css";

const komitmenPelayanan = [
  "Memberikan layanan informasi publik secara cepat, tepat waktu, dan dengan biaya yang terjangkau.",
  "Menjaga keakuratan, kemutakhiran, dan kejelasan informasi yang disampaikan kepada masyarakat.",
  "Melayani pemohon informasi tanpa membedakan latar belakang, status sosial, maupun golongan.",
  "Melindungi informasi yang dikecualikan sesuai dengan ketentuan peraturan perundang‑undangan.",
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

function Maklumat() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Maklumat Pelayanan Informasi</h1>
        <p className="subpage-hero-sub">
          Pernyataan komitmen Dinas Pemuda dan Olahraga Provinsi Sumatera Barat
          dalam memberikan layanan informasi publik kepada masyarakat.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Isi Maklumat Pelayanan</h2>
          <p className="subpage-section-subtitle">
            Kami berkomitmen untuk menyelenggarakan pelayanan informasi publik
            yang transparan, akuntabel, dan berorientasi pada kebutuhan warga.
          </p>
          <ul className="subpage-list">
            {komitmenPelayanan.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Informasi Kontak PPID</h2>
          <p className="subpage-section-subtitle">
            Saluran resmi yang dapat digunakan masyarakat untuk menyampaikan
            permohonan informasi maupun pengaduan terkait layanan informasi.
          </p>
          <div className="subpage-info-grid">
            <div>
              <p className="subpage-info-row-label">Alamat Kantor</p>
              <p className="subpage-info-row-value">
                Jl. M. Yunus, Lubuk Lintah, Kec. Kuranji, Kota Padang,
                Sumatera Barat 25151
              </p>
            </div>
            <div>
              <p className="subpage-info-row-label">Email PPID</p>
              <p className="subpage-info-row-value">
                ppid.dispora@sumbarprov.go.id
              </p>
            </div>
            <div>
              <p className="subpage-info-row-label">Telepon</p>
              <p className="subpage-info-row-value">(0751) 21512</p>
            </div>
            <div>
              <p className="subpage-info-row-label">Jam Layanan</p>
              <p className="subpage-info-row-value">
                Senin – Jumat, pukul 08.00 – 15.30 WIB (hari kerja)
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Maklumat;