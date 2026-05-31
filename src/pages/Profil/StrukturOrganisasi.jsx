import React, { useState } from 'react';
import './StrukturOrganisasi.css';
import strukturImage from '../../assets/images/Stuktur_Dispora.jpg';

const departments = [
  {
    id: 1,
    nama: 'Kepala Dinas',
    deskripsi: 'Pemimpin utama yang bertanggung jawab atas seluruh operasional Dinas Pemuda dan Olahraga Provinsi Sumatera Barat.',
    icon: '👔'
  },
  {
    id: 2,
    nama: 'Sekretariat',
    deskripsi: 'Menangani administrasi, keuangan, kepegawaian, dan manajemen umum dinas.',
    icon: '📋'
  },
  {
    id: 3,
    nama: 'Bidang Pemberdayaan Pemuda',
    deskripsi: 'Fokus pada program pemberdayaan dan pengembangan potensi pemuda di Sumatera Barat.',
    icon: '👥'
  },
  {
    id: 4,
    nama: 'Bidang Pengembangan Pemuda',
    deskripsi: 'Menangani pengembangan kapasitas dan kompetensi pemuda melalui berbagai program terstruktur.',
    icon: '📚'
  },
  {
    id: 5,
    nama: 'Bidang Pembudayaan Pemuda',
    deskripsi: 'Mempromosikan nilai-nilai budaya, karakter, dan jati diri pemuda Minangkabau.',
    icon: '🎭'
  },
  {
    id: 6,
    nama: 'Bidang Peningkatan Prestasi Olahraga',
    deskripsi: 'Mengembangkan dan membina atlet-atlet berprestasi di berbagai cabang olahraga.',
    icon: '🏅'
  },
  {
    id: 7,
    nama: 'UPTD',
    deskripsi: 'Unit Pelaksana Teknis Dinas yang melaksanakan program-program operasional di lapangan.',
    icon: '⚙️'
  }
];

const StrukturOrganisasi = () => {
  const [expandedDept, setExpandedDept] = useState(null);

  const toggleDept = (id) => {
    setExpandedDept(expandedDept === id ? null : id);
  };

  return (
    <div className="struktur-organisasi-page">

      {/* Banner — dark header persis seperti Sejarah */}
      <section className="banner">
        <div className="banner-content">
          <h1>Struktur Organisasi</h1>
          <p>Susunan dan Hierarki Dinas Pemuda dan Olahraga Provinsi Sumatera Barat</p>
        </div>

        {/* Ornamen gelombang kanan bawah */}
        <div className="banner-ornament">
          <svg viewBox="0 0 220 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 25 Q27 5 55 25 Q83 45 110 25 Q137 5 165 25 Q193 45 220 25"
              stroke="currentColor" strokeWidth="2" fill="none"
            />
            <path
              d="M0 25 Q27 45 55 25 Q83 5 110 25 Q137 45 165 25 Q193 5 220 25"
              stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5"
            />
          </svg>
        </div>
      </section>

      {/* Content — beige background */}
      <section className="content">
        <div className="container">

          {/* Kolom kiri — gambar sticky */}
          <div className="image-section">
            <div className="image-wrapper">
              <img
                src={strukturImage}
                alt="Bagan Struktur Organisasi Dinas Pemuda dan Olahraga"
                className="struktur-image"
              />
              <div className="image-overlay">
                <p className="image-caption">
                  Bagan Struktur Organisasi Dinas Pemuda dan Olahraga Provinsi Sumatera Barat
                </p>
              </div>
            </div>
          </div>

          {/* Kolom kanan — scroll */}
          <div className="right-column">

          {/* Daftar Departemen */}
          <div className="departments-section">
            <h2>Daftar Departemen</h2>
            <p className="section-subtitle">Klik kartu untuk melihat detail setiap departemen</p>

            <div className="departments-grid">
              {departments.map(dept => (
                <div
                  key={dept.id}
                  className={`department-card ${expandedDept === dept.id ? 'expanded' : ''}`}
                  onClick={() => toggleDept(dept.id)}
                >
                  <div className="dept-header">
                    <span className="dept-icon">{dept.icon}</span>
                    <h3>{dept.nama}</h3>
                  </div>
                  <p className="dept-desc">{dept.deskripsi}</p>
                  <button className="expand-btn">
                    {expandedDept === dept.id ? '▲ Tutup' : '▼ Selengkapnya'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Info boxes */}
          <div className="info-section">
            <div className="info-box">
              <h3>📌 Tentang Struktur Organisasi</h3>
              <p>
                Struktur organisasi Dinas Pemuda dan Olahraga dirancang untuk memastikan
                efektivitas dalam menjalankan misi pengembangan pemuda dan olahraga di
                Provinsi Sumatera Barat. Setiap bidang memiliki peran strategis dalam
                mencapai visi dan misi organisasi.
              </p>
            </div>

            <div className="info-box">
              <h3>📞 Hubungi Kami</h3>
              <p>
                <strong>Alamat:</strong> Jl. M. Yunus, Lubuk Lintah, Kec. Kuranji,
                Kota Padang, Sumatera Barat 25151<br /><br />
                <strong>Telepon:</strong> (0751) 21512<br />
                <strong>Email:</strong> dispora@sumbarprov.go.id<br />
                <strong>Jam Kerja:</strong> Senin – Jumat, 08.00 – 17.00 WIB
              </p>
            </div>
          </div>

          </div>{/* end right-column */}

        </div>
      </section>
    </div>
  );
};

export default StrukturOrganisasi;