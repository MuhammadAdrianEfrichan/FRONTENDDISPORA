import "./StandarPelayananPublik.css";

function StandarPelayananPublik() {
  return (
    <div className="info-layanan-page">
      <section className="info-layanan-hero">
        <div className="info-layanan-hero-inner">
          <p className="info-layanan-kicker">INFORMASI LAYANAN</p>
          <h1 className="info-layanan-title">Standar Pelayanan Publik</h1>
          <p className="info-layanan-subtitle">
            Ringkasan standar pelayanan publik pada Dinas Pemuda dan Olahraga
            Provinsi Sumatera Barat, meliputi jenis layanan, persyaratan,
            waktu pelayanan, dan mekanisme penyampaian layanan.
          </p>
        </div>
      </section>

      <section className="info-layanan-content">
        <h2 className="info-layanan-section-title">Komponen Standar Pelayanan</h2>
        <div className="info-layanan-grid">
          <article className="info-layanan-card">
            <h3>Jenis Layanan</h3>
            <p>
              Layanan terkait kepemudaan, keolahragaan, dan fasilitasi kegiatan
              lembaga/organisasi yang berkaitan dengan tugas dan fungsi DISPORA
              Provinsi Sumatera Barat.
            </p>
          </article>

          <article className="info-layanan-card">
            <h3>Persyaratan Administratif</h3>
            <ul className="info-layanan-list">
              <li>Surat permohonan resmi dari pemohon/organisasi.</li>
              <li>Fotokopi identitas penanggung jawab kegiatan.</li>
              <li>Proposal atau deskripsi singkat kegiatan/layanan yang diminta.</li>
            </ul>
          </article>

          <article className="info-layanan-card">
            <h3>Waktu Penyelesaian</h3>
            <p>
              Waktu penyelesaian pelayanan disesuaikan dengan jenis layanan
              yang dimohonkan, dengan prinsip kepastian waktu dan transparansi
              proses sesuai ketentuan yang berlaku.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default StandarPelayananPublik;

