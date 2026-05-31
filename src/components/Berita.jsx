import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Berita.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Normalisasi SAMA PERSIS dengan BeritaUtama.jsx ───────────
function normalizeItem(item) {
  const gambarRaw =
    item.gambar      || item.foto         ||
    item.image       || item.thumbnail    ||
    item.foto_berita || "";

  const gambar =
    !gambarRaw                    ? "" :
    gambarRaw.startsWith("http")  ? gambarRaw :
    `${BASE_URL}${gambarRaw.startsWith("/") ? "" : "/"}${gambarRaw}`;

  const kategori =
    item.kategori        || item.kategori_berita ||
    item.category        || item.nama_kategori   || "";

  return {
    id:        item.id        || item.berita_id || Math.random(),
    slug:      item.slug      || item.id        || "",
    judul:     item.judul     || item.title     || item.nama  || "Tanpa Judul",
    ringkasan: item.ringkasan || item.excerpt   || item.deskripsi || item.isi?.slice(0, 160) || "",
    tanggal:   item.tanggal   || item.date      || item.created_at || "",
    kategori,
    gambar,
  };
}

const kategoriWarna = {
  olahraga:   { bg: "#FF7733", color: "#fff"    },
  kepemudaan: { bg: "#B9BBB6", color: "#1a1a1a" },
};

function KategoriBadge({ label, variant = "light" }) {
  const key   = label?.toLowerCase();
  const style = kategoriWarna[key] || { bg: "#ddd", color: "#333" };
  return (
    <span
      className="berita-badge"
      style={
        variant === "dark"
          ? { background: "rgba(255,255,255,0.18)", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }
          : { background: style.bg, color: style.color }
      }
    >
      {label}
    </span>
  );
}

// ── Skeleton ──────────────────────────────────────────────────
function SkeletonFeature() {
  return (
    <div className="berita-feature berita-skeleton">
      <div className="berita-skeleton-img" />
      <div className="berita-feature-body" style={{ gap: 10 }}>
        <div className="berita-skeleton-line" style={{ width: "40%", height: 14 }} />
        <div className="berita-skeleton-line" style={{ width: "85%", height: 22 }} />
        <div className="berita-skeleton-line" style={{ width: "70%", height: 22 }} />
        <div className="berita-skeleton-line" style={{ width: "90%", height: 13 }} />
        <div className="berita-skeleton-line" style={{ width: "60%", height: 13 }} />
      </div>
    </div>
  );
}

function SkeletonSmall() {
  return (
    <div className="berita-small-card berita-skeleton">
      <div className="berita-skeleton-img" style={{ width: 100, height: 80, flexShrink: 0 }} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>
        <div className="berita-skeleton-line" style={{ width: "50%", height: 12 }} />
        <div className="berita-skeleton-line" style={{ width: "90%", height: 14 }} />
        <div className="berita-skeleton-line" style={{ width: "75%", height: 13 }} />
      </div>
    </div>
  );
}

export default function Berita() {
  const [dataBerita, setDataBerita] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res  = await axios.get(`${BASE_URL}/api/berita/${INSTANSI_ID}`);
        const raw  = res.data.data || res.data.results || res.data || [];
        const list = Array.isArray(raw) ? raw : [];
        setDataBerita(list.map(normalizeItem));
      } catch (err) {
        console.error("[Berita] Gagal fetch:", err);
        setError("Gagal memuat berita.");
      } finally {
        setLoading(false);
      }
    };
    fetchBerita();
  }, []);

  // Ambil 4 berita terbaru untuk ditampilkan di home
  const beritaUtama = dataBerita[0];
  const beritaKiri  = dataBerita[1];
  const beritaKanan = dataBerita.slice(2, 4);

  return (
    <section className="berita-section">
      <div className="berita-deco-circle berita-deco-1" />
      <div className="berita-deco-dots" />

      {/* ── HEADER ── */}
      <div className="berita-header">
        <div className="berita-header-left">
        <h2 className="berita-kicker">📰 Berita Terkini</h2>
        </div>
        <Link to="/berita-utama" className="btn-lihat-semua">
          Lihat Semua →
        </Link>
      </div>

      {/* ── LOADING ── */}
      {loading && (
        <div className="berita-grid">
          <SkeletonFeature />
          <div className="berita-col-right">
            <SkeletonSmall />
            <div className="berita-small-list">
              <SkeletonSmall />
              <SkeletonSmall />
            </div>
          </div>
        </div>
      )}

      {/* ── ERROR ── */}
      {!loading && error && (
        <div className="berita-error">
          <span>⚠️</span>
          <p>{error}</p>
          <Link to="/berita-utama" className="btn-lihat-semua">
            Buka Halaman Berita →
          </Link>
        </div>
      )}

      {/* ── KOSONG ── */}
      {!loading && !error && dataBerita.length === 0 && (
        <div className="berita-error">
          <span>📰</span>
          <p>Belum ada berita tersedia.</p>
        </div>
      )}

      {/* ── GRID UTAMA ── */}
      {!loading && !error && dataBerita.length > 0 && (
        <div className="berita-grid">

          {/* Feature — berita utama */}
          {beritaUtama && (
            <article className="berita-feature">
              <div className="berita-feature-img-wrap">
                {beritaUtama.gambar ? (
                  <img
                    src={beritaUtama.gambar}
                    alt={beritaUtama.judul}
                    className="berita-feature-img"
                    onError={e => { e.target.style.display = "none"; }}
                  />
                ) : (
                  <div className="berita-img-placeholder">📰</div>
                )}
                <div className="berita-feature-gradient" />
              </div>
              <div className="berita-feature-body">
                <div className="berita-feature-meta">
                  <KategoriBadge label={beritaUtama.kategori} variant="dark" />
                  {beritaUtama.tanggal && (
                    <span className="berita-meta-date">🗓 {beritaUtama.tanggal}</span>
                  )}
                </div>
                <h3 className="berita-feature-title">{beritaUtama.judul}</h3>
                {beritaUtama.ringkasan && (
                  <p className="berita-feature-ringkas">{beritaUtama.ringkasan}</p>
                )}
                <div className="berita-feature-footer">
                  <span className="berita-meta-penulis">✍ DISPORA Sumbar</span>
                  {/* Link ke halaman detail berita */}
                  <Link to={`/berita/${beritaUtama.slug}`} className="btn-baca">
                    Baca Selengkapnya →
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Right column */}
          <div className="berita-col-right">

            {/* Secondary card */}
            {beritaKiri && (
              <Link to={`/berita/${beritaKiri.slug}`} className="berita-secondary">
                <div className="berita-secondary-img-wrap">
                  {beritaKiri.gambar ? (
                    <img
                      src={beritaKiri.gambar}
                      alt={beritaKiri.judul}
                      className="berita-secondary-img"
                      onError={e => { e.target.style.display = "none"; }}
                    />
                  ) : (
                    <div className="berita-img-placeholder">📰</div>
                  )}
                </div>
                <div className="berita-secondary-body">
                  <div className="berita-row-meta">
                    <KategoriBadge label={beritaKiri.kategori} />
                    {beritaKiri.tanggal && (
                      <span className="berita-meta-date-sm">🗓 {beritaKiri.tanggal}</span>
                    )}
                  </div>
                  <h3 className="berita-secondary-title">{beritaKiri.judul}</h3>
                  {beritaKiri.ringkasan && (
                    <p className="berita-secondary-ringkas">{beritaKiri.ringkasan}</p>
                  )}
                  <span className="btn-baca-sm">Baca →</span>
                </div>
              </Link>
            )}

            {/* Small cards */}
            {beritaKanan.length > 0 && (
              <div className="berita-small-list">
                {beritaKanan.map((item) => (
                  <Link key={item.id} to={`/berita/${item.slug}`} className="berita-small-card">
                    <div className="berita-small-img-wrap">
                      {item.gambar ? (
                        <img
                          src={item.gambar}
                          alt={item.judul}
                          className="berita-small-img"
                          onError={e => { e.target.style.display = "none"; }}
                        />
                      ) : (
                        <div className="berita-img-placeholder berita-img-placeholder--sm">📰</div>
                      )}
                    </div>
                    <div className="berita-small-body">
                      <div className="berita-row-meta">
                        <KategoriBadge label={item.kategori} />
                        {item.tanggal && (
                          <span className="berita-meta-date-sm">{item.tanggal}</span>
                        )}
                      </div>
                      <h4 className="berita-small-title">{item.judul}</h4>
                      {item.ringkasan && (
                        <p className="berita-small-ringkas">{item.ringkasan}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}