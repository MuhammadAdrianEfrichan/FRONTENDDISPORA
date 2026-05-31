import "./MakhlumatLayanan.css";

function MakhlumatLayanan() {
  return (
    <div className="info-layanan-page">
      <section className="info-layanan-hero">
        <div className="info-layanan-hero-inner">
          <p className="info-layanan-kicker">INFORMASI LAYANAN</p>
          <h1 className="info-layanan-title">Maklumat Pelayanan</h1>
          <p className="info-layanan-subtitle">
            Pernyataan komitmen DISPORA Provinsi Sumatera Barat untuk
            menyelenggarakan pelayanan publik secara profesional, transparan,
            cepat, dan berorientasi pada kepuasan masyarakat.
          </p>
        </div>
      </section>

      <section className="info-layanan-content">
        <h2 className="info-layanan-section-title">Komitmen Pelayanan</h2>
        <div className="info-layanan-grid">
          <article className="info-layanan-card">
            <h3>Integritas & Profesionalitas</h3>
            <p>
              Setiap pejabat dan petugas pelayanan berkomitmen memberikan
              layanan tanpa pungutan liar, diskriminasi, atau perlakuan tidak
              adil kepada masyarakat.
            </p>
          </article>

          <article className="info-layanan-card">
            <h3>Transparansi Prosedur</h3>
            <p>
              Prosedur, persyaratan, waktu, dan biaya pelayanan diinformasikan
              secara terbuka sehingga mudah diakses dan dipahami oleh masyarakat.
            </p>
          </article>

          <article className="info-layanan-card">
            <h3>Respons Terhadap Pengaduan</h3>
            <ul className="info-layanan-list">
              <li>Setiap pengaduan akan dicatat dan diverifikasi.</li>
              <li>Pengadu akan mendapatkan informasi perkembangan penanganan.</li>
              <li>Hasil tindak lanjut disampaikan sesuai ketentuan yang berlaku.</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}

export default MakhlumatLayanan;

