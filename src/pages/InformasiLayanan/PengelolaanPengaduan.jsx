import "./PengelolaanPengaduan.css";

function PengelolaanPengaduan() {
  return (
    <div className="info-layanan-page">
      <section className="info-layanan-hero">
        <div className="info-layanan-hero-inner">
          <p className="info-layanan-kicker">INFORMASI LAYANAN</p>
          <h1 className="info-layanan-title">Pengelolaan Pengaduan Masyarakat</h1>
          <p className="info-layanan-subtitle">
            Mekanisme penyaluran, penerimaan, serta tindak lanjut pengaduan
            masyarakat terkait layanan Dinas Pemuda dan Olahraga Provinsi
            Sumatera Barat.
          </p>
        </div>
      </section>

      <section className="info-layanan-content">
        <h2 className="info-layanan-section-title">Saluran Pengaduan</h2>
        <div className="info-layanan-grid">
          <article className="info-layanan-card">
            <h3>Langsung Datang</h3>
            <p>
              Masyarakat dapat menyampaikan pengaduan secara langsung ke loket
              pelayanan DISPORA dengan membawa dokumen pendukung yang relevan.
            </p>
          </article>

          <article className="info-layanan-card">
            <h3>Melalui Surat / Email</h3>
            <p>
              Pengaduan dapat diajukan melalui surat resmi atau email yang
              ditujukan kepada Kepala Dinas dengan mencantumkan identitas,
              uraian pengaduan, dan bukti pendukung.
            </p>
          </article>

          <article className="info-layanan-card">
            <h3>Tindak Lanjut</h3>
            <ul className="info-layanan-list">
              <li>Pencatatan pengaduan dalam sistem administrasi.</li>
              <li>Verifikasi awal dan klasifikasi jenis pengaduan.</li>
              <li>Penanganan oleh unit terkait dan penyampaian jawaban ke pemohon.</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}

export default PengelolaanPengaduan;

