import { useState, useEffect, useMemo } from "react";
import "./Foto.css";

// Pakai proxy Vite (sudah diset di vite.config.js)
// Saat production set VITE_API_URL=https://api-web.sumbarprov.go.id di .env
const BASE_URL   = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Normalkan field dari API ──────────────────────────────────
function normalizeItem(item) {
  const imageRaw =
    item.cover     ||   // ← INI yang benar
    item.image     || item.foto      ||
    item.gambar    || item.thumbnail ||
    item.url       || "";

  let imageUrl = "";
  if (imageRaw) {
    if (imageRaw.startsWith("http")) {
      imageUrl = imageRaw;
    } else if (imageRaw.startsWith("/")) {
      imageUrl = `https://api-web.sumbarprov.go.id${imageRaw}`;
    } else {
      imageUrl = `https://api-web.sumbarprov.go.id/${imageRaw}`;
    }
  }

  const kategori =
    item.kategori      || item.category     ||
    item.nama_kategori || item.tipe         || "Kegiatan";

  return {
    id:       item.id      || item.galeri_id || Math.random(),
    slug:     item.slug    || item.id        || "",
    judul:    item.judul   || item.title     || item.nama  || "Foto Kegiatan",
    kategori,
    tanggal:  item.tanggal || item.date      || item.created_at || "",
    urls: { small: imageUrl, regular: imageUrl },
    alt_description: item.judul || item.title || "",
  };
}

function IconSearch() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  );
}

function IconZoom() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
    </svg>
  );
}

function IconChevron({ dir }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}/>
    </svg>
  );
}

function SkeletonItem() {
  return (
    <div className="foto-skeleton">
      <div className="foto-skeleton-img" />
      <div className="foto-skeleton-body">
        <div className="foto-skeleton-line" />
        <div className="foto-skeleton-line foto-skeleton-short" />
      </div>
    </div>
  );
}

export default function Foto() {
  const [photos,   setPhotos]   = useState([]);
  const [status,   setStatus]   = useState("loading");
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("Semua");
  const [selected, setSelected] = useState(null);
  const [lbIdx,    setLbIdx]    = useState(0);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setStatus("loading");
        const res  = await fetch(`${BASE_URL}/api/galery-foto/${INSTANSI_ID}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const raw  = data.data || data.results || data || [];
        const list = Array.isArray(raw) ? raw : [];

        // Debug — lihat struktur field di console browser
        if (list.length > 0) {
          console.log("[Foto] Contoh field dari API:", list[0]);
        }

        setPhotos(list.map(normalizeItem));
        setStatus("success");
      } catch (err) {
        console.error("[Foto] Gagal fetch:", err);
        setStatus("error");
      }
    };
    fetchPhotos();
  }, []);

  // Kategori dinamis dari data API
  const kategoriList = useMemo(() => [
    "Semua",
    ...Array.from(new Set(photos.map(p => p.kategori).filter(Boolean)))
  ], [photos]);

  const filtered = useMemo(() => {
    let data = photos;
    if (filter !== "Semua") {
      data = data.filter(p => p.kategori === filter);
    }
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(p => p.judul.toLowerCase().includes(q));
    }
    return data;
  }, [photos, search, filter]);

  // Lightbox navigation
  const openLightbox = (item) => {
    const idx = filtered.findIndex(p => p.id === item.id);
    setSelected(item);
    setLbIdx(idx);
  };
  const lbPrev = (e) => {
    e.stopPropagation();
    const idx = (lbIdx - 1 + filtered.length) % filtered.length;
    setLbIdx(idx);
    setSelected(filtered[idx]);
  };
  const lbNext = (e) => {
    e.stopPropagation();
    const idx = (lbIdx + 1) % filtered.length;
    setLbIdx(idx);
    setSelected(filtered[idx]);
  };

  // Keyboard lightbox
  useEffect(() => {
    if (!selected) return;
    const handler = (e) => {
      if (e.key === "Escape")      setSelected(null);
      if (e.key === "ArrowLeft")   { const i = (lbIdx-1+filtered.length)%filtered.length; setLbIdx(i); setSelected(filtered[i]); }
      if (e.key === "ArrowRight")  { const i = (lbIdx+1)%filtered.length; setLbIdx(i); setSelected(filtered[i]); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, lbIdx, filtered]);

  return (
    <div className="foto-page">

      {/* HERO */}
      <header className="foto-hero">
        <div className="foto-hero-bg" />
        <div className="foto-hero-vignette" />
        <div className="foto-hero-content">
          <p className="foto-hero-kicker">Dokumentasi Kegiatan</p>
          <h1 className="foto-hero-title">Galeri Foto DISPORA</h1>
          <p className="foto-hero-sub">Provinsi Sumatera Barat</p>
        </div>
        {status === "success" && (
          <div className="foto-hero-count">{photos.length} Foto</div>
        )}
      </header>

      {/* TOOLBAR */}
      <div className="foto-toolbar">
        {/* Filter kategori — dinamis dari API */}
        <div className="foto-filters">
          <span className="foto-filter-label">Kategori</span>
          {kategoriList.map((k) => (
            <button
              key={k}
              className={`foto-filter-btn ${filter === k ? "active" : ""}`}
              onClick={() => setFilter(k)}
            >
              {k}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="foto-search-wrap">
          <IconSearch />
          <input
            type="text"
            placeholder="Cari foto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="foto-search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>
      </div>

      {/* BODY */}
      <div className="foto-body">

        {status === "loading" && (
          <div className="foto-grid">
            {Array.from({ length: 9 }).map((_, i) => <SkeletonItem key={i} />)}
          </div>
        )}

        {status === "error" && (
          <div className="foto-empty">
            <span className="foto-empty-icon">⚠️</span>
            <p>Gagal memuat foto. Periksa koneksi internet.</p>
          </div>
        )}

        {status === "success" && filtered.length === 0 && (
          <div className="foto-empty">
            <span className="foto-empty-icon">🖼</span>
            <p>{search ? `Tidak ada foto untuk "${search}"` : `Tidak ada foto untuk kategori "${filter}"`}</p>
          </div>
        )}

        {status === "success" && filtered.length > 0 && (
          <>
            <p className="foto-result-count">
              Menampilkan <strong>{filtered.length}</strong> foto
              {filter !== "Semua" && <> · {filter}</>}
              {search && <> · pencarian "{search}"</>}
            </p>

            <div className="foto-grid">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="foto-grid-item"
                  onClick={() => openLightbox(item)}
                >
                  {item.urls.small ? (
                    <img
                      src={item.urls.small}
                      alt={item.judul}
                      loading="lazy"
                      onError={e => { e.target.style.display = "none"; }}
                    />
                  ) : (
                    <div className="foto-img-placeholder">📷</div>
                  )}
                  <div className="foto-item-overlay">
                    <p className="foto-item-caption">{item.judul}</p>
                    <div className="foto-item-meta">
                      <span className="foto-item-cat">{item.kategori}</span>
                      <IconZoom />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* LIGHTBOX */}
      {selected && (
        <div className="foto-lightbox" onClick={() => setSelected(null)}>
          <div className="foto-lb-box" onClick={e => e.stopPropagation()}>

            <button className="foto-lb-close" onClick={() => setSelected(null)}>✕</button>

            {/* Nav prev */}
            {filtered.length > 1 && (
              <button className="foto-lb-nav foto-lb-nav--prev" onClick={lbPrev}>
                <IconChevron dir="left" />
              </button>
            )}

            <div className="foto-lb-img-wrap">
              {selected.urls.regular ? (
                <img src={selected.urls.regular} alt={selected.judul} />
              ) : (
                <div className="foto-img-placeholder foto-img-placeholder--lg">📷</div>
              )}
            </div>

            {/* Nav next */}
            {filtered.length > 1 && (
              <button className="foto-lb-nav foto-lb-nav--next" onClick={lbNext}>
                <IconChevron dir="right" />
              </button>
            )}

            <div className="foto-lb-info">
              <h3>{selected.judul}</h3>
              <div className="foto-lb-meta">
                <span className="foto-lb-cat">{selected.kategori}</span>
                {selected.tanggal && <span className="foto-lb-date">{selected.tanggal}</span>}
                <span className="foto-lb-counter">{lbIdx + 1} / {filtered.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}