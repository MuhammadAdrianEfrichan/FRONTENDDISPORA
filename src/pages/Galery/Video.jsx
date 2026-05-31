import { useState, useEffect, useMemo, useRef } from "react";
import "./Video.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Deteksi tipe & URL video ──────────────────────────────────
function getVideoType(url) {
  if (!url) return "unknown";
  if (/youtube\.com|youtu\.be/.test(url)) return "youtube";
  if (/vimeo\.com/.test(url))             return "vimeo";
  if (/\.(mp4|webm|ogg)$/i.test(url))    return "direct";
  return "unknown";
}

function getYoutubeId(url) {
  const patterns = [
    /youtu\.be\/([^?&]+)/,
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtube\.com\/embed\/([^?&]+)/,
    /youtube\.com\/shorts\/([^?&]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

function getVimeoId(url) {
  const m = url.match(/vimeo\.com\/(\d+)/);
  return m ? m[1] : null;
}

function getEmbedUrl(url) {
  const type = getVideoType(url);
  if (type === "youtube") {
    const id = getYoutubeId(url);
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
  }
  if (type === "vimeo") {
    const id = getVimeoId(url);
    return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
  }
  if (type === "direct") return url;
  return null;
}

function getThumbnail(url) {
  if (!url) return null;
  if (getVideoType(url) === "youtube") {
    const id = getYoutubeId(url);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  }
  return null;
}

// ── Normalisasi item dari API ─────────────────────────────────
function normalizeItem(item) {
  const videoUrl =
    item.url       || item.video     ||
    item.link      || item.video_url ||
    item.embed_url || "";

  const thumbnail =
    item.thumbnail || item.gambar    ||
    item.image     || item.foto      ||
    getThumbnail(videoUrl) || "";

  return {
    id:       item.id        || item.galeri_id || Math.random(),
    judul:    item.judul     || item.title     || item.nama || "Video Kegiatan",
    kategori: item.kategori  || item.category  || item.tipe || "Kegiatan",
    tanggal:  item.tanggal   || item.date      || item.created_at || "",
    videoUrl,
    thumbnail,
    embedUrl: getEmbedUrl(videoUrl),
    type:     getVideoType(videoUrl),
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

// ── Icons ─────────────────────────────────────────────────────
function IconPlay() {
  return (
    <svg viewBox="0 0 56 56" fill="none" width="100%" height="100%">
      <circle cx="28" cy="28" r="28" fill="rgba(18,15,10,0.65)" />
      <polygon points="22,18 42,28 22,38" fill="#f5efe3" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  );
}

function IconChevron({ dir }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}/>
    </svg>
  );
}

// ── Skeleton ──────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="vid-skeleton">
      <div className="vid-skeleton-thumb" />
      <div className="vid-skeleton-body">
        <div className="vid-skeleton-line" />
        <div className="vid-skeleton-line vid-skeleton-short" />
      </div>
    </div>
  );
}

// ── Video Card ────────────────────────────────────────────────
function VideoCard({ item, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="vid-card" onClick={() => onClick(item)}>
      <div className="vid-card-thumb">
        {item.thumbnail && !imgError ? (
          <img
            src={item.thumbnail}
            alt={item.judul}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="vid-thumb-fallback">🎬</div>
        )}
        <div className="vid-play-btn"><IconPlay /></div>
        <div className="vid-type-badge">
          {item.type === "youtube" ? "▶ YouTube" :
           item.type === "vimeo"   ? "▶ Vimeo"   :
           item.type === "direct"  ? "▶ Video"   : "▶ Video"}
        </div>
      </div>
      <div className="vid-card-info">
        <h3 className="vid-card-title">{item.judul}</h3>
        <div className="vid-card-meta">
          <span className="vid-card-cat">{item.kategori}</span>
          {item.tanggal && (
            <span className="vid-card-date">{formatDate(item.tanggal)}</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────
export default function Video() {
  const [videos,   setVideos]   = useState([]);
  const [status,   setStatus]   = useState("loading");
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("Semua");
  const [selected, setSelected] = useState(null);
  const [lbIdx,    setLbIdx]    = useState(0);
  const iframeRef               = useRef(null);

  // ── Fetch ──────────────────────────────────────────────────
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setStatus("loading");
        const res  = await fetch(`${BASE_URL}/api/galery-video/${INSTANSI_ID}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const raw  = data.data || data.results || data || [];
        const list = Array.isArray(raw) ? raw : [];

        if (list.length > 0) console.log("[Video] Field API:", list[0]);

        setVideos(list.map(normalizeItem));
        setStatus("success");
      } catch (err) {
        console.error("[Video] Gagal fetch:", err);
        setStatus("error");
      }
    };
    fetchVideos();
  }, []);

  // ── Kategori dinamis ───────────────────────────────────────
  const kategoriList = useMemo(() => [
    "Semua",
    ...Array.from(new Set(videos.map(v => v.kategori).filter(Boolean))),
  ], [videos]);

  // ── Filter + search ────────────────────────────────────────
  const filtered = useMemo(() => {
    let data = videos;
    if (filter !== "Semua") data = data.filter(v => v.kategori === filter);
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(v => v.judul.toLowerCase().includes(q));
    }
    return data;
  }, [videos, search, filter]);

  // ── Lightbox ───────────────────────────────────────────────
  const openLightbox = (item) => {
    const idx = filtered.findIndex(v => v.id === item.id);
    setSelected(item);
    setLbIdx(idx >= 0 ? idx : 0);
  };

  const closeLightbox = () => setSelected(null);

  const lbPrev = (e) => {
    e.stopPropagation();
    const idx = (lbIdx - 1 + filtered.length) % filtered.length;
    setLbIdx(idx); setSelected(filtered[idx]);
  };

  const lbNext = (e) => {
    e.stopPropagation();
    const idx = (lbIdx + 1) % filtered.length;
    setLbIdx(idx); setSelected(filtered[idx]);
  };

  useEffect(() => {
    if (!selected) return;
    const handler = (e) => {
      if (e.key === "Escape")     closeLightbox();
      if (e.key === "ArrowLeft")  { const i = (lbIdx-1+filtered.length)%filtered.length; setLbIdx(i); setSelected(filtered[i]); }
      if (e.key === "ArrowRight") { const i = (lbIdx+1)%filtered.length; setLbIdx(i); setSelected(filtered[i]); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, lbIdx, filtered]);

  // ── RENDER ─────────────────────────────────────────────────
  return (
    <div className="vid-page">

      {/* HERO */}
      <header className="vid-hero">
        <div className="vid-hero-bg" />
        <div className="vid-hero-vignette" />
        <div className="vid-hero-content">
          <p className="vid-hero-kicker">Dokumentasi Kegiatan</p>
          <h1 className="vid-hero-title">Galeri Video<br />DISPORA</h1>
          <p className="vid-hero-sub">Provinsi Sumatera Barat</p>
        </div>
        {status === "success" && (
          <div className="vid-hero-count">{videos.length} Video</div>
        )}
      </header>

      {/* TOOLBAR */}
      <div className="vid-toolbar">
        <div className="vid-filters">
          <span className="vid-filter-label">Kategori</span>
          {kategoriList.map((k) => (
            <button
              key={k}
              className={`vid-filter-btn ${filter === k ? "active" : ""}`}
              onClick={() => setFilter(k)}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="vid-search-wrap">
          <IconSearch />
          <input
            type="text"
            placeholder="Cari video..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="vid-search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>
      </div>

      {/* BODY */}
      <div className="vid-body">

        {status === "loading" && (
          <div className="vid-grid">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {status === "error" && (
          <div className="vid-empty">
            <span className="vid-empty-icon">⚠️</span>
            <p>Gagal memuat video. Periksa koneksi internet.</p>
            <button className="vid-retry-btn" onClick={() => window.location.reload()}>
              Coba Lagi
            </button>
          </div>
        )}

        {status === "success" && filtered.length === 0 && (
          <div className="vid-empty">
            <span className="vid-empty-icon">🎬</span>
            <p>
              {search
                ? `Tidak ada video untuk "${search}"`
                : `Tidak ada video untuk kategori "${filter}"`}
            </p>
          </div>
        )}

        {status === "success" && filtered.length > 0 && (
          <>
            <p className="vid-result-count">
              Menampilkan <strong>{filtered.length}</strong> video
              {filter !== "Semua" && <> · {filter}</>}
              {search && <> · pencarian "{search}"</>}
            </p>
            <div className="vid-grid">
              {filtered.map((item) => (
                <VideoCard key={item.id} item={item} onClick={openLightbox} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* LIGHTBOX */}
      {selected && (
        <div className="vid-lightbox" onClick={closeLightbox}>
          <div className="vid-lb-box" onClick={(e) => e.stopPropagation()}>

            <button className="vid-lb-close" onClick={closeLightbox}>
              <IconClose />
            </button>

            {filtered.length > 1 && (
              <button className="vid-lb-nav vid-lb-nav--prev" onClick={lbPrev}>
                <IconChevron dir="left" />
              </button>
            )}

            <div className="vid-lb-player">
              {selected.embedUrl ? (
                selected.type === "direct" ? (
                  <video
                    ref={iframeRef}
                    src={selected.embedUrl}
                    controls autoPlay
                    className="vid-lb-video"
                  />
                ) : (
                  <iframe
                    ref={iframeRef}
                    src={selected.embedUrl}
                    title={selected.judul}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="vid-lb-iframe"
                  />
                )
              ) : (
                <div className="vid-lb-no-player">
                  <span>🎬</span>
                  <p>Video tidak dapat diputar.</p>
                  {selected.videoUrl && (
                    <a href={selected.videoUrl} target="_blank" rel="noreferrer">
                      Buka di tab baru ↗
                    </a>
                  )}
                </div>
              )}
            </div>

            {filtered.length > 1 && (
              <button className="vid-lb-nav vid-lb-nav--next" onClick={lbNext}>
                <IconChevron dir="right" />
              </button>
            )}

            <div className="vid-lb-info">
              <h3>{selected.judul}</h3>
              <div className="vid-lb-meta">
                <span className="vid-lb-cat">{selected.kategori}</span>
                {selected.tanggal && (
                  <span className="vid-lb-date">{formatDate(selected.tanggal)}</span>
                )}
                <span className="vid-lb-counter">{lbIdx + 1} / {filtered.length}</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}