import "./InformasiDikecualikan.css";

const contohPengecualian = [
  {
    id: 1,
    judul: "Data Pribadi Pegawai dan Atlet",
    deskripsi:
      "Informasi yang berkaitan dengan rahasia pribadi, termasuk data kesehatan, data keluarga, dan informasi sensitif lainnya yang dilindungi undang‑undang.",
  },
  {
    id: 2,
    judul: "Dokumen yang Masih dalam Proses",
    deskripsi:
      "Dokumen kebijakan atau keputusan yang masih dalam proses perumusan internal dan belum ditetapkan secara resmi.",
  },
  {
    id: 3,
    judul: "Informasi yang Dapat Menghambat Penegakan Hukum",
    deskripsi:
      "Informasi yang apabila dibuka dapat mengganggu proses penyelidikan, pengawasan, atau penegakan hukum oleh instansi berwenang.",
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

function InformasiDikecualikan() {
  return (
    <div className="subpage-page">
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />

        <p className="subpage-hero-kicker">PPID DISPORA</p>
        <h1 className="subpage-hero-title">Informasi yang Dikecualikan</h1>
        <p className="subpage-hero-sub">
          Jenis informasi di lingkungan DISPORA yang tidak dapat diberikan
          kepada publik karena dilindungi oleh peraturan perundang‑undangan.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">
          <h2 className="subpage-section-title">Prinsip Pengujian Konsekuensi</h2>
          <p className="subpage-section-subtitle">
            Sebelum menetapkan suatu informasi sebagai dikecualikan, PPID
            melakukan pengujian konsekuensi terhadap kemungkinan dampak
            apabila informasi tersebut dibuka.
          </p>
          <ul className="subpage-list">
            <li>
              Menilai potensi kerugian terhadap kepentingan yang dilindungi
              undang‑undang.
            </li>
            <li>
              Menimbang manfaat keterbukaan informasi dibandingkan risiko
              yang muncul.
            </li>
            <li>
              Mendokumentasikan hasil pengujian sebagai dasar penetapan
              pengecualian informasi.
            </li>
          </ul>
        </section>

        <section className="subpage-section">
          <h2 className="subpage-section-title">
            Contoh Kategori Informasi yang Dikecualikan
          </h2>
          <div className="subpage-card-grid">
            {contohPengecualian.map((item) => (
              <article key={item.id} className="subpage-card">
                <p className="subpage-card-kicker">Kategori</p>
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

export default InformasiDikecualikan;