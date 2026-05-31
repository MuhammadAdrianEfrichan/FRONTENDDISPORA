import "./BidangPemberdayaanPemuda.css";

const programPemberdayaan = [
  {
    id: 1,
    judul: "Pemberdayaan Organisasi Kepemudaan",
    deskripsi:
      "Penguatan kapasitas organisasi kepemudaan melalui fasilitasi kelembagaan, pelatihan manajemen, dan dukungan program kolaboratif.",
  },
  {
    id: 2,
    judul: "Gerakan Pemuda Berdaya",
    deskripsi:
      "Program yang mendorong pemuda terlibat aktif dalam isu sosial, ekonomi, dan lingkungan di lingkungannya masing‑masing.",
  },
  {
    id: 3,
    judul: "Partisipasi Pemuda dalam Pembangunan",
    deskripsi:
      "Fasilitasi forum konsultasi dan musyawarah pemuda untuk memberikan masukan terhadap perencanaan pembangunan daerah.",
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

function BidangPemberdayaanPemuda() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">Bidang</p>
        <h1 className="subpage-hero-title">Bidang Pemberdayaan Pemuda</h1>
        <p className="subpage-hero-sub">
          Bidang yang mendorong kemandirian, partisipasi, dan kepeloporan
          pemuda dalam pembangunan daerah.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Fokus Pemberdayaan</h2>
          <p className="subpage-section-subtitle">
            Pemberdayaan pemuda dilakukan melalui pendekatan komunitas,
            penguatan jaringan, dan peningkatan akses terhadap peluang.
          </p>
          <ul className="subpage-list">
            <li>
              Mendukung pembentukan dan penguatan organisasi kepemudaan di
              tingkat desa, kecamatan, hingga provinsi.
            </li>
            <li>
              Menyelenggarakan pendidikan politik dan kebangsaan bagi pemuda
              untuk meningkatkan literasi demokrasi.
            </li>
            <li>
              Memfasilitasi akses pemuda terhadap program pelatihan kerja dan
              kewirausahaan.
            </li>
            <li>
              Mengembangkan jejaring pemuda lintas sektor untuk mendorong inisiatif
              sosial dan kemanusiaan.
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">Program Pemberdayaan Utama</h2>
          <p className="subpage-section-subtitle">
            Contoh program yang menggambarkan peran Bidang Pemberdayaan Pemuda.
          </p>
          <div className="subpage-card-grid">
            {programPemberdayaan.map((item) => (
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

export default BidangPemberdayaanPemuda;