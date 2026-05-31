import { useState, useEffect } from "react";
import axios from "axios";
import "./Pemberitahuan.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Kategori yang dianggap "pengumuman" ──────────────────────
// Sesuaikan dengan nama kategori dari API kamu
// (cek console log untuk melihat kategori yang tersedia)
const KATEGORI_PENGUMUMAN = [
  "pengumuman",
  "pemberitahuan",
  "informasi",
  "seleksi",
  "pendaftaran",
];

// ── Normalisasi SAMA dengan BeritaUtama.jsx ──────────────────
function normalizeItem(item) {
  const gambarRaw =
    item.gambar      || item.foto         ||
    item.image       || item.thumbnail    ||
    item.foto_berita || "";

  const gambar =
    !gambarRaw                   ? "" :
    gambarRaw.startsWith("http") ? gambarRaw :
    `${BASE_URL}${gambarRaw.startsWith("/") ? "" : "/"}${gambarRaw}`;

  const kategori =
    item.kategori        || item.kategori_berita ||
    item.category        || item.nama_kategori   || "";

  return {
    id:       item.id        || item.berita_id || Math.random(),
    slug:     item.slug      || item.id        || "",
    judul:    item.judul     || item.title     || item.nama  || "Tanpa Judul",
    ringkas:  item.ringkasan || item.excerpt   || item.deskripsi ||
              item.keterangan || item.isi?.slice?.(0, 180) || "",
    tanggal:  item.tanggal   || item.date      || item.created_at || "",
    kategori,
    gambar,
  };
}

function formatDate(str) {
  if (!str) return "";
  try {
    return new Date(str).toLocaleDateString("id-ID", {
      day: "2-digit", month: "long", year: "numeric",
    });
  } catch { return str; }
}

// ── Skeleton ──────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="subpage-card subpage-card-skeleton">
      <div className="sk-line" style={{ width: "45%", height: 11 }} />
      <div className="sk-line" style={{ width: "85%", height: 18, marginTop: 10 }} />
      <div className="sk-line" style={{ width: "70%", height: 18 }} />
      <div className="sk-line" style={{ width: "95%", height: 13, marginTop: 10 }} />
      <div className="sk-line" style={{ width: "80%", height: 13 }} />
      <div className="sk-line" style={{ width: "60%", height: 13 }} />
    </div>
  );
}

function HeroDeco() {
  return (
    <svg width="220" height="130" viewBox="0 0 220 130" fill="none" className="subpage-hero-deco">
      <path
        d="M10 65 Q40 10 85 42 Q130 74 108 108 Q86 142 62 118 Q38 94 72 74 Q106 54 136 76 Q166 98 154 118 Q142 138 174 106 Q206 74 214 52"
        stroke="#c87941" strokeWidth="1.3" fill="none" strokeLinecap="round"
      />
      <path
        d="M32 85 Q54 44 84 64 Q114 84 102 116"
        stroke="#c87941" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.5"
      />
      <circle cx="10" cy="65" r="2.5" fill="#c87941" opacity="0.6" />
      <circle cx="214" cy="52" r="2" fill="#c87941" opacity="0.4" />
    </svg>
  );
}

export default function Pemberitahuan() {
  const [data,    setData]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [search,  setSearch]  = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Endpoint SAMA dengan BeritaUtama
        const res  = await axios.get(`${BASE_URL}/api/Pengumuman/${INSTANSI_ID}`);
        const raw  = res.data.data || res.data.results || res.data || [];
        const list = Array.isArray(raw) ? raw : [];

        // Debug — lihat semua kategori yang tersedia di console
        if (list.length > 0) {
          console.log("[Pemberitahuan] Contoh field:", list[0]);
          console.log("[Pemberitahuan] Kategori tersedia:",
            [...new Set(list.map(i =>
              i.kategori || i.kategori_berita || i.category || i.nama_kategori
            ).filter(Boolean))]
          );
        }

        // Filter hanya kategori pengumuman/pemberitahuan
        const filtered = list.filter((item) => {
          const kat = (
            item.kategori        ||
            item.kategori_berita ||
            item.category        ||
            item.nama_kategori   || ""
          ).toLowerCase();
          return KATEGORI_PENGUMUMAN.some(k => kat.includes(k));
        });

        // Kalau tidak ada yang cocok → tampilkan semua (fallback)
        // dan catat di console supaya bisa menyesuaikan KATEGORI_PENGUMUMAN
        if (filtered.length === 0 && list.length > 0) {
          console.warn(
            "[Pemberitahuan] Tidak ada item yang cocok dengan KATEGORI_PENGUMUMAN.\n" +
            "Sesuaikan array KATEGORI_PENGUMUMAN dengan kategori API kamu.\n" +
            "Menampilkan semua data sebagai fallback."
          );
          setData(list.map(normalizeItem));
        } else {
          setData(filtered.map(normalizeItem));
        }
      } catch (err) {
        console.error("[Pemberitahuan] Gagal fetch:", err);
        setError("Gagal memuat pemberitahuan. Periksa koneksi internet.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter search
  const filtered = search
    ? data.filter(d => d.judul.toLowerCase().includes(search.toLowerCase()))
    : data;

  return (
    <div className="subpage-page">

      {/* HERO */}
      <header className="subpage-hero">
        <div className="subpage-hero-bg" />
        <div className="subpage-hero-vignette" />
        <HeroDeco />
        <p className="subpage-hero-kicker">Informasi Resmi</p>
        <h1 className="subpage-hero-title">Pengumuman</h1>
        <p className="subpage-hero-sub">
          Kumpulan pemberitahuan resmi dan informasi singkat terkait program,
          layanan, dan kegiatan DISPORA Sumatera Barat.
        </p>
      </header>

      <main className="subpage-body">
        <section className="subpage-section">

          {/* Header section + search */}
          <div className="pb-section-header">
            <div>
              <h2 className="subpage-section-title">Daftar Pemberitahuan Terbaru</h2>
              {!loading && !error && (
                <p className="subpage-section-subtitle">
                  {filtered.length} pemberitahuan ditemukan
                </p>
              )}
            </div>
            <div className="pb-search-wrap">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Cari pemberitahuan..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button className="pb-search-clear" onClick={() => setSearch("")}>✕</button>
              )}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="subpage-card-grid">
              {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="pb-state">
              <span>⚠️</span>
              <p>{error}</p>
              <button className="pb-retry" onClick={() => window.location.reload()}>
                🔄 Coba Lagi
              </button>
            </div>
          )}

          {/* Kosong */}
          {!loading && !error && filtered.length === 0 && (
            <div className="pb-state">
              <span>📋</span>
              <p>
                {search
                  ? `Tidak ada pemberitahuan untuk "${search}"`
                  : "Belum ada pemberitahuan tersedia."}
              </p>
            </div>
          )}

          {/* Data */}
          {!loading && !error && filtered.length > 0 && (
            <div className="subpage-card-grid">
              {filtered.map((item) => (
                <article key={item.id} className="subpage-card">
                  <p className="subpage-card-kicker">
                    {item.kategori && (
                      <span className="pb-kategori-tag">{item.kategori}</span>
                    )}
                    {formatDate(item.tanggal) || item.tanggal}
                  </p>
                  <h3 className="subpage-card-title">{item.judul}</h3>
                  {item.ringkas && (
                    <p className="subpage-card-text">{item.ringkas}</p>
                  )}
                  {item.gambar && (
                    <img
                      src={item.gambar}
                      alt={item.judul}
                      className="pb-card-img"
                      onError={e => { e.target.style.display = "none"; }}
                    />
                  )}
                </article>
              ))}
            </div>
          )}

        </section>
      </main>
    </div>
  );
}