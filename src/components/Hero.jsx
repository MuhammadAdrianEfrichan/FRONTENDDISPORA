import { useEffect, useState } from "react";
import "./Hero.css";

const FALLBACK_TICKER = [
  "Pendaftaran Program Beasiswa Pemuda Berprestasi 2025 telah dibuka",
  "Kejuaraan Olahraga Pelajar Daerah (POPDA) Sumbar 2025 segera dimulai",
  "Sosialisasi Program Kepemudaan Kabupaten/Kota — Pendaftaran Online Tersedia",
  "Seleksi Kontingen PON 2025 Sumatera Barat dimulai bulan ini",
  "Workshop Wirausaha Muda Sumatera Barat — Daftar Sekarang",
];

const BG_API          = "https://api-web.sumbarprov.go.id/api/pages/background/2612";
const PENGUMUMAN_API  = "https://api-web.sumbarprov.go.id/api/pengumuman/2612";
const BASE_URL        = "https://api-web.sumbarprov.go.id";

function Hero() {
  const [now, setNow]           = useState(new Date());
  const [bgImage, setBgImage]   = useState(null);
  const [tickerItems, setTickerItems] = useState(FALLBACK_TICKER);

  // ── Clock ──
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // ── Fetch Background dari API ──
  useEffect(() => {
    (async () => {
      try {
        const res  = await fetch(BG_API);
        const json = await res.json();
        const gambar = json?.data?.gambar;
        if (gambar) {
          setBgImage(gambar.startsWith("http") ? gambar : `${BASE_URL}${gambar}`);
        }
      } catch (e) {
        console.error("Gagal memuat background:", e);
      }
    })();
  }, []);

  // ── Fetch Pengumuman dari API untuk Running Text ──
  useEffect(() => {
    (async () => {
      try {
        const res  = await fetch(PENGUMUMAN_API);
        const json = await res.json();

        // Tangani berbagai bentuk response
        const raw  = json?.data || json?.results || json || [];
        const list = Array.isArray(raw) ? raw : [];

        if (list.length > 0) {
          const titles = list
            .filter(item => item.title || item.judul || item.nama)
            .map(item => {
              const judul    = item.title || item.judul || item.nama || "";
              const kategori = item.category || item.kategori || "";
              // Format: "[Kategori] Judul Pengumuman"
              return kategori ? `[${kategori}] ${judul}` : judul;
            });

          if (titles.length > 0) setTickerItems(titles);
        }
      } catch (e) {
        console.error("Gagal memuat pengumuman ticker:", e);
        // Tetap pakai FALLBACK_TICKER jika gagal
      }
    })();
  }, []);

  // ── Scroll ke section kalender ──
  const handleScrollToKalender = (e) => {
    e.preventDefault();
    const section = document.getElementById("kalender-kegiatan");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // ── Format tanggal ──
  const tanggalLengkap = now.toLocaleDateString("id-ID", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric",
  });
  const hari = now.toLocaleDateString("id-ID", { weekday: "long" });
  const jam  = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  // Dobel agar ticker tidak terputus saat loop
  const tickerDouble = [...tickerItems, ...tickerItems];

  return (
    <section className="hero">
      {/* ── Background Image dari API ── */}
      <div className="hero-bg-wrap">
        <div
          className="hero-bg-slide active"
          style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
        />
        {!bgImage && <div className="hero-bg-slide active hero-bg-fallback" />}
        <div className="hero-bg-overlay" />
      </div>

      <div className="hero-inner">
        {/* ══ KIRI — Teks ══ */}
        <div className="hero-text">
          <div className="hero-badge">Dispora Sumbar</div>

          <h1 className="hero-title">
            Mewujudkan Pemuda
            <span>Aktif, Kreatif &amp; Berprestasi</span>
          </h1>

          <div className="hero-divider" />

          <div className="hero-actions">
            <a href="/berita" className="hero-button primary">➔ Lihat Berita Terkini</a>
            <button
              type="button"
              className="hero-button ghost"
              onClick={handleScrollToKalender}
            >
              ☰ Jadwal Kegiatan
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-item">
              <span className="hero-stat-number">34+</span>
              <span className="hero-stat-label">Cabang Olahraga Binaan</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-number">1.200+</span>
              <span className="hero-stat-label">Atlet &amp; Pemuda Aktif</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-number">50+</span>
              <span className="hero-stat-label">Program &amp; Kegiatan Tahunan</span>
            </div>
          </div>
        </div>

        {/* ══ KANAN — Panel Info ══ */}
        <div className="hero-side-panel">
          <div className="hero-info-card hero-info-main">
            <div className="hero-info-header">
              <span className="hero-info-label">📅 Informasi Hari Ini</span>
              <span className="hero-info-location">📍 Kota Padang</span>
            </div>
            <div className="hero-info-row hero-info-date">
              <div>
                <div className="hero-info-day">{hari}</div>
                <div className="hero-info-detail">{tanggalLengkap}</div>
              </div>
              <div className="hero-info-time">
                {jam} <small style={{ fontSize: "0.55em", opacity: 0.7 }}>WIB</small>
              </div>
            </div>
          </div>

          <div className="hero-info-grid">
            <div className="hero-info-card small">
              <span className="hero-info-label">📋 Agenda</span>
              <div className="hero-info-detail">
                Rapat koordinasi pembinaan atlet PON dan sosialisasi program kepemudaan.
              </div>
            </div>
            <div className="hero-info-card small">
              <span className="hero-info-label">📞 Layanan</span>
              <div className="hero-info-detail">
                Hubungi layanan informasi kami atau kunjungi halaman kontak resmi.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Ticker Pengumuman dari API ── */}
      <div className="hero-ticker">
        <div className="hero-ticker-label">📢 Pengumuman</div>
        <div className="hero-ticker-track">
          <div className="hero-ticker-inner">
            {tickerDouble.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;