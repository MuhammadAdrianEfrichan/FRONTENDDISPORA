import React, { useState } from 'react';
import './TentangKami.css';

const tugasFungsi = [
  { id: 1, judul: 'Perumusan Kebijakan Teknis', deskripsi: 'Penyelenggaraan perumusan kebijakan teknis di bidang Pemuda dan Olahraga yang menjadi kewenangan Daerah', icon: '📋' },
  { id: 2, judul: 'Pelaksanaan Kebijakan Teknis', deskripsi: 'Penyelenggaraan pelaksanaan kebijakan teknis di bidang Pemuda dan Olahraga yang menjadi kewenangan Daerah', icon: '✅' },
  { id: 3, judul: 'Administrasi Dinas', deskripsi: 'Penyelenggaraan administrasi Dinas yang mendukung kelancaran semua operasional', icon: '📑' },
  { id: 4, judul: 'Evaluasi dan Pelaporan', deskripsi: 'Penyelenggaraan evaluasi dan pelaporan di bidang Pemuda dan Olahraga', icon: '📊' },
  { id: 5, judul: 'Tugas Tambahan', deskripsi: 'Penyelenggaraan tugas lain yang diberikan oleh pimpinan sesuai dengan tugas dan fungsinya', icon: '⚙️' },
];

const unitKerja = [
  { id: 1, nama: 'Bidang Pemberdayaan Pemuda', deskripsi: 'Menangani program pemberdayaan dan pengembangan pemuda Indonesia yang berkelanjutan', tugas: ['Perumusan kebijakan bidang pemberdayaan pemuda', 'Pelaksanaan program pemberdayaan pemuda', 'Pembinaan organisasi kepemudaan', 'Monitoring dan evaluasi program'] },
  { id: 2, nama: 'Bidang Pengembangan Pemuda', deskripsi: 'Fokus pada pengembangan kapasitas dan potensi pemuda melalui berbagai program inovatif', tugas: ['Perumusan kebijakan pengembangan pemuda', 'Program pelatihan dan pendidikan pemuda', 'Pengembangan kepemimpinan pemuda', 'Koordinasi dengan lembaga pendidikan'] },
  { id: 3, nama: 'Bidang Pembudayaan Pemuda', deskripsi: 'Mempromosikan nilai-nilai budaya, karakter, dan identitas pemuda Indonesia', tugas: ['Perumusan kebijakan pembudayaan pemuda', 'Program pelestarian budaya pemuda', 'Pembangunan karakter pemuda', 'Promosi nilai-nilai nasionalisme'] },
  { id: 4, nama: 'Bidang Peningkatan Prestasi Olahraga', deskripsi: 'Mengembangkan dan membina atlet-atlet berprestasi di berbagai cabang olahraga', tugas: ['Pembinaan atlet muda berbakat', 'Pengembangan olahraga prestasi', 'Kompetisi dan event olahraga', 'Fasilitas dan infrastruktur olahraga'] },
  { id: 5, nama: 'Sekretariat', deskripsi: 'Menangani administrasi, keuangan, kepegawaian, dan manajemen umum dinas', tugas: ['Administrasi dan ketatausahaan', 'Pengelolaan keuangan dinas', 'Manajemen sumber daya manusia', 'Pelaporan dan dokumentasi'] },
  { id: 6, nama: 'Unit Pelaksana Teknis Dinas (UPTD)', deskripsi: 'Melaksanakan program-program operasional dan teknis di lapangan', tugas: ['Pelaksanaan program lapangan', 'Pengelolaan fasilitas olahraga', 'Monitoring kegiatan', 'Layanan teknis kepada masyarakat'] },
];

const TentangKami = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const toggleExpanded = (index) => setExpandedIndex(expandedIndex === index ? null : index);

  return (
    <div className="tentang-kami-page">

      {/* ── BANNER ── */}
      <section className="banner">
        <div className="banner-content">
          <h1>Tentang Kami</h1>
          <p>Mengenal Dinas Pemuda dan Olahraga Provinsi Sumatera Barat</p>
        </div>
        <div className="banner-ornament">
          <svg viewBox="0 0 220 50" fill="none">
            <path d="M0 25 Q27 5 55 25 Q83 45 110 25 Q137 5 165 25 Q193 45 220 25"
              stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M0 25 Q27 45 55 25 Q83 5 110 25 Q137 45 165 25 Q193 5 220 25"
              stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5"/>
          </svg>
        </div>
        <div className="banner-bottom-line" />
      </section>

      {/* ── CONTENT ── */}
      <section className="content">
        <div className="container">

          {/* Intro */}
          <div className="intro-section">
            <div className="intro-box">
              <h2>Tugas Pokok Dinas</h2>
              <p className="intro-text">
                Dinas Pemuda dan Olahraga Provinsi Sumatera Barat mempunyai tugas membantu Gubernur
                melaksanakan urusan pemerintahan bidang Pemuda dan Olahraga yang menjadi kewenangan
                Daerah serta tugas pembantuan yang ditugaskan kepada Daerah. Kami berkomitmen untuk
                mengembangkan potensi pemuda dan membangun budaya olahraga yang sehat dan berprestasi.
              </p>
            </div>
          </div>

          {/* Tugas dan Fungsi */}
          <div className="tugas-fungsi-section">
            <h2>Tugas dan Fungsi Dinas</h2>
            <p className="section-subtitle">
              Dinas Pemuda dan Olahraga menjalankan 5 tugas dan fungsi utama dalam operasionalnya
            </p>
            <div className="tugas-grid">
              {tugasFungsi.map((tugas) => (
                <div key={tugas.id} className="tugas-card">
                  <span className="tugas-icon">{tugas.icon}</span>
                  <h3>{tugas.judul}</h3>
                  <p>{tugas.deskripsi}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Unit Kerja */}
          <div className="unit-kerja-section">
            <h2>Unit Kerja Dinas</h2>
            <p className="section-subtitle">
              Dinas Pemuda dan Olahraga memiliki 6 unit kerja yang menjalankan fungsi-fungsi spesifik
            </p>
            <div className="unit-kerja-list">
              {unitKerja.map((unit, index) => (
                <div key={unit.id} className={`unit-card ${expandedIndex === index ? 'expanded' : ''}`}>
                  <div className="unit-header" onClick={() => toggleExpanded(index)}>
                    <div className="unit-number">{unit.id}</div>
                    <div className="unit-info">
                      <h3>{unit.nama}</h3>
                      <p>{unit.deskripsi}</p>
                    </div>
                    <button className="expand-icon">
                      {expandedIndex === index ? '▲' : '▼'}
                    </button>
                  </div>
                  {expandedIndex === index && (
                    <div className="unit-detail">
                      <h4>Tugas Utama</h4>
                      <ul>
                        {unit.tugas.map((t, idx) => <li key={idx}>{t}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default TentangKami;