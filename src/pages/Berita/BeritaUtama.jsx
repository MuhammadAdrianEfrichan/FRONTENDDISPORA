import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./BeritaUtama.css";

const BASE_URL = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Normalisasi data ──
function normalizeItem(item) {
  const gambarRaw =
    item.gambar || item.foto || item.image ||
    item.thumbnail || item.foto_berita || "";

  const gambar =
    !gambarRaw ? "" :
    gambarRaw.startsWith("http")
      ? gambarRaw
      : `${BASE_URL}${gambarRaw.startsWith("/") ? "" : "/"}${gambarRaw}`;

  const kategori =
    item.kategori || item.kategori_berita ||
    item.category || item.nama_kategori || "";

  return {
    id: item.id || item.berita_id || Math.random(),
    slug: item.slug || item.id || "",
    judul: item.judul || item.title || "Tanpa Judul",
    ringkasan:
      item.ringkasan ||
      item.excerpt ||
      item.deskripsi ||
      item.isi?.slice(0, 160) ||
      "",
    tanggal: item.tanggal || item.date || item.created_at || "",
    kategori,
    gambar,
  };
}

export default function BeritaUtama() {
  const [filter, setFilter] = useState("semua");
  const [dataBerita, setDataBerita] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/berita/${INSTANSI_ID}`);
        const raw = res.data.data || res.data.results || res.data || [];
        const list = Array.isArray(raw) ? raw : [];
        setDataBerita(list.map(normalizeItem));
      } catch (err) {
        setError("Gagal memuat berita.");
      } finally {
        setLoading(false);
      }
    };
    fetchBerita();
  }, []);

  // kategori dinamis
  const kategoriList = [
    "semua",
    ...Array.from(
      new Set(dataBerita.map((b) => b.kategori?.toLowerCase()).filter(Boolean))
    ),
  ];

  const filtered =
    filter === "semua"
      ? dataBerita
      : dataBerita.filter(
          (b) => b.kategori?.toLowerCase() === filter
        );

  // reset page saat filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  // pagination logic
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filtered.slice(startIndex, startIndex + itemsPerPage);

  const [featured, ...rest] = currentData;

  if (loading) return <div className="bu-empty">Memuat berita...</div>;
  if (error) return <div className="bu-empty">{error}</div>;

  return (
    <div className="bu-page">

      {/* HERO */}
      <header className="bu-hero">
        <h1 className="bu-hero-title">Berita DISPORA Sumatera Barat</h1>
        <p className="bu-hero-sub">Informasi Terkini</p>
      </header>

      <div className="bu-body">

        {/* FILTER */}
        <div className="bu-filter-row">
          <span className="bu-filter-label">Filter Kategori</span>
          <div className="bu-filters">
            {kategoriList.map((f) => (
              <button
                key={f}
                className={`bu-fbtn ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* KOSONG */}
        {filtered.length === 0 ? (
          <div className="bu-empty">Tidak ada berita.</div>
        ) : (
          <>
            {/* FEATURED */}
            {featured && (
              <Link to={`/berita/${featured.slug}`} className="bu-featured">
                <div className="bu-feat-img">
                  {featured.gambar ? (
                    <img src={featured.gambar} alt={featured.judul} />
                  ) : (
                    <div className="bu-img-placeholder">📰</div>
                  )}
                </div>
                <div className="bu-feat-body">
                  <h2>{featured.judul}</h2>
                  <p>{featured.ringkasan}</p>
                </div>
              </Link>
            )}

            {/* GRID */}
            <div className="bu-grid">
              {rest.map((item) => (
                <Link key={item.id} to={`/berita/${item.slug}`} className="bu-card">
                  <div className="bu-card-img">
                    {item.gambar ? (
                      <img src={item.gambar} alt={item.judul} />
                    ) : (
                      <div className="bu-img-placeholder">📰</div>
                    )}
                  </div>
                  <div className="bu-card-body">
                    <h3>{item.judul}</h3>
                    <p>{item.ringkasan}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="bu-pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                ←
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={currentPage === i + 1 ? "active" : ""}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}