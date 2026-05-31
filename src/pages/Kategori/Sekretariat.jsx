import { useState } from "react";
import { Link } from "react-router-dom";
import "./Sekretariat.css";
import JenisLayananImage from "../../assets/images/Jenis_Layanan_Dispora.jpg";

const dataSekretariat = [
  {
    id: 1,
    tanggal: "08 JUNI 2023 · 10:00 WIB",
    judul: "Jenis-Jenis Pelayanan",
    ringkas:
      "Rangkuman layanan utama Sekretariat DISPORA Provinsi Sumatera Barat bagi masyarakat dan stakeholder.",
    kategori: "Sekretariat",
    gambar: JenisLayananImage,
    dibaca: 518,
    isPdf: false,
    isImage: true,
  },
  {
    id: 2,
    tanggal: "22 MEI 2023 · 13:20 WIB",
    judul: "Profil Pimpinan DISPORA Sumbar",
    ringkas: null,
    kategori: "Sekretariat",
    gambar: "https://dispora.sumbarprov.go.id/images/2023/05/Kadis_Heri.jpg",
    dibaca: 4221,
    isPdf: false,
    isImage: true,
    profilData: {
      nama: "Drs. Maifrizon, M.Si.",
      nip: "1968 0513 1995 12 1 005",
      pangkatGol: "Pembina Utama Madya / IV d",
      nik: "2172041305680001",
      email: "erylialis68@gmail.com",
      alamat:
        "Komplek Perumahan Redist Green Resident Blok AA6 RT.08/RW.04 Parak Karakah Padang Timur, Sumatera Barat",
      tempatTglLahir: "Solok, 13 Mei 1968",
      pendidikanTerakhir: "S2",
    },
  },
  {
    id: 3,
    tanggal: "18 MEI 2023 · 13:39 WIB",
    judul:
      "Rakor Penyusunan Rencana Kerja DISPORA Sumbar, Gubernur Minta Fokus Menyingkronkan Kegiatan",
    ringkas:
      "Rapat koordinasi penyusunan rencana kerja DISPORA Sumbar bersama berbagai pemangku kepentingan untuk menyelaraskan program prioritas.",
    kategori: "Sekretariat",
    gambar:
      "https://images.pexels.com/photos/1181398/pexels-photo-1181398.jpeg?auto=compress&cs=tinysrgb&w=900",
    dibaca: 465,
    isPdf: false,
  },
  {
    id: 4,
    tanggal: "09 FEBRUARI 2023 · 09:46 WIB",
    judul: "Lakip DISPORA Tahun 2022",
    ringkas:
      "Laporan Kinerja Instansi Pemerintah (LAKIP) DISPORA Provinsi Sumatera Barat tahun 2022.",
    kategori: "Sekretariat",
    gambar: "",
    dibaca: 607,
    isPdf: true,
  },
];

// Decorative swirl — same as BeritaUtama for visual consistency
function HeroDeco() {
  return (
    <svg
      width="220"
      height="130"
      viewBox="0 0 220 130"
      fill="none"
      className="sk-hero-deco"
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

// Download helper
function downloadImage(src, title) {
  const link = document.createElement("a");
  link.href = src;
  link.download = `${title}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ── MODAL ─────────────────────────────────────────
function Modal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="sk-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sk-modal-title"
    >
      <div className="sk-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button
          className="sk-modal-close"
          onClick={onClose}
          aria-label="Tutup modal"
        >
          ✕
        </button>

        {/* Header */}
        <div className="sk-modal-header">
          <p className="sk-modal-header-kicker">{item.kategori}</p>
          <h2 className="sk-modal-title" id="sk-modal-title">
            {item.judul}
          </h2>
          <p className="sk-modal-date">{item.tanggal}</p>
        </div>

        {/* Body */}
        <div className="sk-modal-body">
          {/* Image column */}
          {item.gambar && (
            <div className="sk-modal-img-col">
              <div className="sk-modal-img-wrapper">
                <img
                  src={item.gambar}
                  alt={item.judul}
                  className="sk-modal-img"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x500?text=Gambar+Tidak+Tersedia";
                  }}
                />
              </div>
            </div>
          )}

          {/* Info column */}
          <div className="sk-modal-info-col">
            {/* Profil data */}
            {item.profilData ? (
              <div className="sk-profil-detail">
                {[
                  ["Nama", item.profilData.nama],
                  ["NIP", item.profilData.nip],
                  ["Pangkat/Gol", item.profilData.pangkatGol],
                  ["NIK", item.profilData.nik],
                  ["Email", item.profilData.email],
                  ["Alamat", item.profilData.alamat],
                  ["Tempat/Tgl Lahir", item.profilData.tempatTglLahir],
                  ["Pendidikan", item.profilData.pendidikanTerakhir],
                ].map(([label, value]) => (
                  <div className="sk-profil-detail-row" key={label}>
                    <span className="sk-profil-detail-label">{label}</span>
                    <span className="sk-profil-detail-value">{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="sk-modal-ringkas">{item.ringkas}</p>
            )}

            {/* Stats */}
            <div className="sk-modal-stats">
              <div className="sk-stat-item">
                <span className="sk-stat-label">Dibaca</span>
                <span className="sk-stat-value">
                  {item.dibaca.toLocaleString("id-ID")} kali
                </span>
              </div>
              <div className="sk-stat-item">
                <span className="sk-stat-label">Kategori</span>
                <span className="sk-stat-value">{item.kategori}</span>
              </div>
              <div className="sk-stat-item">
                <span className="sk-stat-label">Sumber</span>
                <span className="sk-stat-value">Admin DISPORA</span>
              </div>
            </div>

            {/* Actions */}
            <div className="sk-modal-actions">
              {item.isImage && (
                <button
                  className="sk-btn-download"
                  onClick={() => downloadImage(item.gambar, item.judul)}
                >
                  ↓ Unduh Gambar
                </button>
              )}
              <button className="sk-btn-close" onClick={onClose}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN COMPONENT ────────────────────────────────
export default function Sekretariat() {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleClick = (item) => {
    if (!item.isPdf) setSelectedItem(item);
  };

  const closeModal = () => setSelectedItem(null);

  return (
    <div className="sk-page">

      {/* HERO */}
      <header className="sk-hero">
        <div className="sk-hero-bg" />
        <div className="sk-hero-vignette" />
        <HeroDeco />
        <p className="sk-hero-kicker">Profil Lembaga</p>
        <h1 className="sk-hero-title">
          Sekretariat DISPORA
          <br />
          Sumatera Barat
        </h1>
        <p className="sk-hero-sub">
          Informasi layanan, kegiatan administrasi, dan dokumentasi Sekretariat
          Dinas Pemuda dan Olahraga Provinsi Sumatera Barat.
        </p>
      </header>

      {/* BODY */}
      <div className="sk-body">
        <div className="sk-section-head">
          <span className="sk-section-tag">Dokumen &amp; Informasi</span>
          <div className="sk-section-rule" />
        </div>

        <div className="sk-list">
          {dataSekretariat.map((item) => (
            <article
              key={item.id}
              className={`sk-item${item.isPdf ? " sk-item--pdf" : ""}`}
              onClick={() => handleClick(item)}
              role={!item.isPdf ? "button" : "presentation"}
              tabIndex={!item.isPdf ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !item.isPdf) handleClick(item);
              }}
            >
              {/* Thumbnail */}
              <div className="sk-thumb">
                {item.isPdf ? (
                  <div className="sk-thumb-pdf">
                    <span className="sk-thumb-pdf-icon">Dokumen</span>
                    <span className="sk-thumb-pdf-label">PDF</span>
                  </div>
                ) : item.gambar ? (
                  <>
                    <img src={item.gambar} alt={item.judul} loading="lazy" />
                    <div className="sk-thumb-shade" />
                  </>
                ) : (
                  <div className="sk-thumb-placeholder">
                    <span className="sk-thumb-placeholder-icon">📄</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="sk-content">
                <div className="sk-meta-top">
                  <span className="sk-date">{item.tanggal}</span>
                  <div className="sk-meta-right">
                    <span>Admin DISPORA</span>
                    <span>Dibaca {item.dibaca.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <div className="sk-title-row">
                  <span className={`sk-badge${item.isPdf ? " sk-badge--pdf" : ""}`}>
                    {item.isPdf ? "PDF" : item.kategori}
                  </span>
                  <h2 className="sk-title">{item.judul}</h2>
                </div>

                {item.profilData ? (
                  <div className="sk-profil-preview">
                    {[
                      ["Nama", item.profilData.nama],
                      ["NIP", item.profilData.nip],
                      ["Pangkat/Gol", item.profilData.pangkatGol],
                    ].map(([label, value]) => (
                      <div className="sk-profil-row" key={label}>
                        <span className="sk-profil-label">{label}</span>
                        <span className="sk-profil-value">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="sk-ringkas">{item.ringkas}</p>
                )}

                {!item.isPdf && (
                  <span className="sk-item-cta">
                    Lihat Detail
                    <span className="sk-cta-line" />
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selectedItem && <Modal item={selectedItem} onClose={closeModal} />}
    </div>
  );
}