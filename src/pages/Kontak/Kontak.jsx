import "./Kontak.css";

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

function Kontak() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">Layanan</p>
        <h1 className="subpage-hero-title">Kontak DISPORA Sumatera Barat</h1>
        <p className="subpage-hero-sub">
          Saluran resmi untuk menyampaikan pertanyaan, saran, maupun
          pengaduan terkait layanan Dinas Pemuda dan Olahraga.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Informasi Kontak</h2>
          <div className="subpage-info-grid">
            <div>
              <p className="subpage-info-row-label">Alamat Kantor</p>
              <p className="subpage-info-row-value">
                Jl. M. Yunus, Lubuk Lintah, Kec. Kuranji, Kota Padang,
                Sumatera Barat 25151
              </p>
            </div>
            <div>
              <p className="subpage-info-row-label">Telepon</p>
              <p className="subpage-info-row-value">(0751) 21512</p>
            </div>
            <div>
              <p className="subpage-info-row-label">Email</p>
              <p className="subpage-info-row-value">dispora@sumbarprov.go.id</p>
            </div>
            <div>
              <p className="subpage-info-row-label">Jam Layanan</p>
              <p className="subpage-info-row-value">
                Senin – Jumat, pukul 08.00 – 15.30 WIB (hari kerja)
              </p>
            </div>
          </div>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Formulir Kontak Cepat</h2>
          <p className="subpage-section-subtitle">
            Form ini bersifat ilustratif. Integrasi pengiriman dapat disesuaikan
            dengan backend yang digunakan.
          </p>
          <form className="kontak-form">
            <div className="kontak-field">
              <label htmlFor="nama">Nama Lengkap</label>
              <input id="nama" type="text" placeholder="Tuliskan nama Anda" />
            </div>
            <div className="kontak-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="contoh: nama@domain.com"
              />
            </div>
            <div className="kontak-field">
              <label htmlFor="subjek">Subjek</label>
              <input id="subjek" type="text" placeholder="Subjek pesan" />
            </div>
            <div className="kontak-field">
              <label htmlFor="pesan">Pesan</label>
              <textarea
                id="pesan"
                rows="4"
                placeholder="Tuliskan pertanyaan, saran, atau pengaduan Anda"
              />
            </div>
            <button className="kontak-submit" type="button">
              Kirim Pesan
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Kontak;