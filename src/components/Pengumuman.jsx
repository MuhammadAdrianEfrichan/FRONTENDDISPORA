import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Pengumuman.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

function resolveStatus(item) {
  const deadlineRaw =
    item.deadline || item.tanggal_tutup || item.tanggal_akhir ||
    item.batas_waktu || item.expired_at || "";

  if (deadlineRaw) {
    const deadline = new Date(deadlineRaw);
    const now      = new Date();
    const diffDays = (deadline - now) / (1000 * 60 * 60 * 24);
    if (diffDays < 0)  return "Terbuka";
    if (diffDays < 7)  return "Segera";
    return "Aktif";
  }

  const kat = (
    item.kategori || item.kategori_berita ||
    item.category || item.nama_kategori || ""
  ).toLowerCase();
  if (kat.includes("seleksi") || kat.includes("pendaftaran")) return "Segera";
  if (kat.includes("informasi")) return "Terbuka";
  return "Aktif";
}

const statusConfig = {
  Aktif:   { bg: "#0d2144", color: "#fff",    dot: "#c8962a" },
  Terbuka: { bg: "#e8edf5", color: "#526070", dot: "#8898aa" },
  Segera:  { bg: "#c8962a", color: "#fff",    dot: "#fff"    },
};

function normalizeItem(item) {
  const gambarRaw =
    item.gambar || item.foto || item.image ||
    item.thumbnail || item.foto_berita || "";

  const gambar =
    !gambarRaw                   ? "" :
    gambarRaw.startsWith("http") ? gambarRaw :
    `${BASE_URL}${gambarRaw.startsWith("/") ? "" : "/"}${gambarRaw}`;

  const kategori =
    item.kategori || item.kategori_berita ||
    item.category || item.nama_kategori   || "Umum";

  const deadlineRaw =
    item.deadline || item.tanggal_tutup || item.tanggal_akhir ||
    item.batas_waktu || item.expired_at || "";

  return {
    id:       item.id        || item.pengumuman_id || Math.random(),
    slug:     item.slug      || item.id            || "",
    judul:    item.judul     || item.title         || item.nama  || "Tanpa Judul",
    ringkas:  item.ringkasan || item.excerpt       || item.deskripsi ||
              item.keterangan || item.isi?.slice?.(0, 160) || "",
    tanggal:  item.tanggal   || item.date          || item.created_at || "",
    deadline: deadlineRaw,
    kategori,
    gambar,
    status:   resolveStatus(item),
  };
}

function formatDate(str) {
  if (!str) return "";
  try {
    return new Date(str).toLocaleDateString("id-ID", {
      day: "2-digit", month: "short", year: "numeric",
    });
  } catch { return str; }
}

function SkeletonCard() {
  return (
    <article className="peng-card" style={{ gap: 10 }}>
      <div className="peng-card-accent" />
      <div className="peng-sk" style={{ width: "40%",  height: 11, borderRadius: 4 }} />
      <div className="peng-sk" style={{ width: "80%",  height: 18, borderRadius: 4, marginTop: 6 }} />
      <div className="peng-sk" style={{ width: "65%",  height: 18, borderRadius: 4 }} />
      <div className="peng-sk" style={{ width: "95%",  height: 13, borderRadius: 4, marginTop: 8 }} />
      <div className="peng-sk" style={{ width: "75%",  height: 13, borderRadius: 4 }} />
    </article>
  );
}

export default function Pengumuman() {
  const [data,    setData]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res  = await axios.get(`${BASE_URL}/api/pengumuman/${INSTANSI_ID}`);

        const raw  = res.data.data || res.data.results ||
        res.data.pengumuman || res.data || [];
        const list = Array.isArray(raw) ? raw : [];

        if (list.length > 0) {
          console.log("[Pengumuman] Contoh data dari API:", list[0]);
        }

        // Ambil 3 item terbaru
        setData(list.slice(0, 3).map(normalizeItem));
      } catch (err) {
        console.error("[Pengumuman] Gagal fetch:", err);

        try {
          console.warn("[Pengumuman] Mencoba fallback ke /api/berita...");
          const fallback = await axios.get(`${BASE_URL}/api/berita/${INSTANSI_ID}`);
          const rawFb    = fallback.data.data || fallback.data.results || fallback.data || [];
          const listFb   = Array.isArray(rawFb) ? rawFb : [];

          const filtered = listFb.filter((item) => {
            const kat = (
              item.kategori || item.kategori_berita ||
              item.category || item.nama_kategori || ""
            ).toLowerCase();
            return ["pengumuman","pemberitahuan","informasi","seleksi","pendaftaran"]
              .some(k => kat.includes(k));
          });

          const result = filtered.length > 0 ? filtered : listFb;
          setData(result.slice(0, 3).map(normalizeItem));
        } catch {
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="peng-section">
      <div className="peng-deco-circle peng-deco-1" />
      <div className="peng-deco-circle peng-deco-2" />

      {/* HEADER */}
      <div className="peng-header">
        <div>
          <p className="peng-kicker">📋 Pengumuman</p>
        </div>
        <Link to="/pemberitahuan" className="peng-btn-all">
          Lihat Semua →
        </Link>
      </div>

      {/* CARDS */}
      <div className="peng-grid">

        {loading && Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}

        {!loading && error && (
          <div className="peng-state">
            <span>⚠️</span>
            <p>Gagal memuat pengumuman.</p>
            <button className="peng-retry" onClick={() => window.location.reload()}>
              🔄 Coba Lagi
            </button>
          </div>
        )}

        {!loading && !error && data.length === 0 && (
          <div className="peng-state">
            <span>📋</span>
            <p>Belum ada pengumuman tersedia.</p>
          </div>
        )}

        {!loading && !error && data.map((item, index) => {
          const st = statusConfig[item.status] || statusConfig.Aktif;
          return (
            <article key={item.id} className={`peng-card peng-card-${index}`}>
              <div className="peng-card-accent" />

              <div className="peng-card-top">
                <span className="peng-kategori">{item.kategori}</span>
                <span
                  className="peng-status"
                  style={{ background: st.bg, color: st.color }}
                >
                  <span className="peng-status-dot" style={{ background: st.dot }} />
                  {item.status}
                </span>
              </div>

              <h3 className="peng-judul">{item.judul}</h3>

              {item.ringkas && (
                <p className="peng-deskripsi">{item.ringkas}</p>
              )}

              <div className="peng-card-footer">
                <div className="peng-card-dates">
                  <span className="peng-date-item">
                    🗓 <span>{formatDate(item.tanggal) || item.tanggal}</span>
                  </span>
                  {item.deadline && (
                    <>
                      <span className="peng-date-divider">·</span>
                      <span className="peng-date-item peng-deadline">
                        ⏳ Tutup: <span>{formatDate(item.deadline)}</span>
                      </span>
                    </>
                  )}
                </div>
                <Link to="/pemberitahuan" className="peng-btn-detail">
                  Detail →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* BANNER CTA */}
      <div className="peng-banner">
        <div className="peng-banner-text">
          <p className="peng-banner-title">Ada pertanyaan seputar program DISPORA?</p>
          <p className="peng-banner-sub">Hubungi kami melalui halaman kontak resmi.</p>
        </div>
        <Link to="/kontak" className="peng-banner-btn">Hubungi Kami →</Link>
      </div>
    </section>
  );
}