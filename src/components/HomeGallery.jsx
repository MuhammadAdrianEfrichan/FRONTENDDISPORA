import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HomeGallery.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Helpers ──────────────────────────────────────────────────
function getYouTubeId(url) {
  if (!url) return null;
  const m =
    url.match(/youtube\.com\/watch\?v=([^&]+)/) ||
    url.match(/youtu\.be\/([^?]+)/)              ||
    url.match(/youtube\.com\/embed\/([^?]+)/);
  return m ? m[1] : null;
}

function getThumbnail(url) {
  const ytId = getYouTubeId(url);
  if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  return "";
}

function normalizePhoto(item) {
  const gambarRaw =
    item.cover   ||   // ← field yang benar dari API
    item.gambar  || item.foto  || item.image || item.url || "";

  const image =
    !gambarRaw                   ? "" :
    gambarRaw.startsWith("http") ? gambarRaw :
    `https://api-web.sumbarprov.go.id${gambarRaw.startsWith("/") ? "" : "/"}${gambarRaw}`;

  return {
    id:      item.id    || Math.random(),
    judul:   item.title || item.judul || item.nama || "Foto Kegiatan",  // ← title dulu
    tanggal: item.created_at || item.tanggal || item.date || "",
    image,
  };
}

function normalizeVideo(item) {
  const videoUrl =
    item.url       || item.video     || item.link      ||
    item.video_url || item.embed_url || "";
  const thumb =
    item.thumbnail || item.gambar    || item.image     ||
    item.foto      || getThumbnail(videoUrl);
  const thumbFull =
    !thumb                   ? "" :
    thumb.startsWith("http") ? thumb :
    `${BASE_URL}${thumb.startsWith("/") ? "" : "/"}${thumb}`;
  return {
    id:        item.id    || Math.random(),
    judul:     item.judul || item.title || item.nama || "Video Kegiatan",
    tanggal:   item.tanggal || item.date || item.created_at || "",
    thumbnail: thumbFull,
    videoUrl,
    ytId:      getYouTubeId(videoUrl),
  };
}

// ── Skeleton ──────────────────────────────────────────────────
function Sk({ h = 14, w = "100%", r = 6, mb = 8 }) {
  return (
    <div
      className="hg-sk"
      style={{ height: h, width: w, borderRadius: r, marginBottom: mb }}
    />
  );
}

// ── Video Lightbox ────────────────────────────────────────────
function VideoModal({ item, onClose }) {
  useEffect(() => {
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  const src = item.ytId
    ? `https://www.youtube.com/embed/${item.ytId}?autoplay=1`
    : item.videoUrl;

  return (
    <div className="hg-modal" onClick={onClose}>
      <div className="hg-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="hg-modal-close" onClick={onClose}>✕</button>
        <iframe
          src={src}
          title={item.judul}
          allowFullScreen
          allow="autoplay; fullscreen"
          className="hg-modal-iframe"
        />
        <p className="hg-modal-title">{item.judul}</p>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────
export default function HomeGallery() {
  const [photos,      setPhotos]      = useState([]);
  const [videos,      setVideos]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [resPhoto, resVideo] = await Promise.allSettled([
          fetch(`${BASE_URL}/api/galery-foto/${INSTANSI_ID}`),
          fetch(`${BASE_URL}/api/galery-video/${INSTANSI_ID}`),
        ]);

        if (resPhoto.status === "fulfilled" && resPhoto.value.ok) {
          const json = await resPhoto.value.json();
          const raw  = json.data ?? json.results ?? json ?? [];
          setPhotos(Array.isArray(raw) ? raw.map(normalizePhoto).slice(0, 6) : []);
        }

        if (resVideo.status === "fulfilled" && resVideo.value.ok) {
          const json = await resVideo.value.json();
          const raw  = json.data ?? json.results ?? json ?? [];
          setVideos(Array.isArray(raw) ? raw.map(normalizeVideo).slice(0, 4) : []);
        }
      } catch (err) {
        console.error("[HomeGallery]", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <section className="hg-section">
      <div className="hg-deco-1" />
      <div className="hg-deco-2" />

      {/* ── HEADER ── */}
      <div className="hg-header">
        <div>
          <p className="hg-kicker">Dokumentasi Kegiatan</p>
        </div>
        <div className="hg-header-links">
          <Link to="/foto"  className="hg-btn-link hg-btn-link--ghost">🖼 Semua Foto</Link>
          <Link to="/video" className="hg-btn-link hg-btn-link--solid">▶ Semua Video</Link>
        </div>
      </div>

      {/* ── LAYOUT ── */}
      <div className="hg-layout">

        {/* ══ KIRI — VIDEO ══ */}
        <div className="hg-col hg-col--video">
          <div className="hg-col-head">
            <span className="hg-col-label hg-col-label--video">▶ Video Kegiatan</span>
            <Link to="/video" className="hg-col-more">Lihat semua →</Link>
          </div>

          {loading ? (
            <div className="hg-video-list">
              {/* Skeleton featured */}
              <div>
                <div>
                  <div className="hg-sk" style={{ position: "absolute", inset: 0, borderRadius: 0, height: "100%", marginBottom: 0 }} />
                </div>
                <div style={{ padding: "14px 16px 16px", background: "#fff" }}>
                  <Sk w="40%" h={10} mb={8} r={20} />
                  <Sk w="85%" h={14} mb={6} />
                  <Sk w="55%" h={11} mb={0} />
                </div>
              </div>
              {/* Skeleton list items */}
              {[0, 1, 2].map((i) => (
                <div key={i} className="hg-video-item" style={{ pointerEvents: "none" }}>
                  <div style={{ width: 140, aspectRatio: "16/9", background: "#e8eef8", flexShrink: 0, position: "relative" }}>
                    <div className="hg-sk" style={{ position: "absolute", inset: 0, borderRadius: 0, height: "100%", marginBottom: 0 }} />
                  </div>
                  <div className="hg-video-item-info">
                    <Sk w="80%" h={13} mb={6} />
                    <Sk w="50%" h={11} mb={0} />
                  </div>
                </div>
              ))}
            </div>
          ) : videos.length === 0 ? (
            <div className="hg-empty">
              <span>🎬</span>
              <p>Belum ada video tersedia.</p>
            </div>
          ) : (
            <div className="hg-video-list">

              {/* Video pertama — featured besar 16:9 */}
              {videos[0] && (
                <button
                  className="hg-video-featured"
                  onClick={() => setActiveVideo(videos[0])}
                >
                  <div className="hg-video-featured-thumb">
                    {videos[0].thumbnail ? (
                      <img src={videos[0].thumbnail} alt={videos[0].judul} loading="lazy" />
                    ) : (
                      <div className="hg-video-no-thumb">🎬</div>
                    )}
                    <div className="hg-video-play-btn">
                      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  </div>
                  <div className="hg-video-featured-info">
                    <span className="hg-video-badge">▶ Video</span>
                    <p className="hg-video-featured-title">{videos[0].judul}</p>
                    {videos[0].tanggal && (
                      <p className="hg-video-date">{videos[0].tanggal}</p>
                    )}
                  </div>
                </button>
              )}

              {/* Video 2–4 — list item dengan thumbnail 16:9 seragam */}
              {videos.slice(1, 4).map((v) => (
                <button
                  key={v.id}
                  className="hg-video-item"
                  onClick={() => setActiveVideo(v)}
                >
                  <div className="hg-video-thumb">
                    {v.thumbnail ? (
                      <img src={v.thumbnail} alt={v.judul} loading="lazy" />
                    ) : (
                      <div className="hg-video-no-thumb-sm">🎬</div>
                    )}
                    <div className="hg-video-play-sm">
                      <svg viewBox="0 0 24 24" width="14" height="14">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="hg-video-item-info">
                    <p className="hg-video-item-title">{v.judul}</p>
                    {v.tanggal && <p className="hg-video-date">{v.tanggal}</p>}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── DIVIDER ── */}
        <div className="hg-divider" />

        {/* ══ KANAN — FOTO ══ */}
        <div className="hg-col hg-col--foto">
          <div className="hg-col-head">
            <span className="hg-col-label hg-col-label--foto">🖼 Foto Kegiatan</span>
            <Link to="/foto" className="hg-col-more">Lihat semua →</Link>
          </div>

          {loading ? (
            <div className="hg-foto-grid">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    aspectRatio: "16/9",
                    borderRadius: 8,
                    overflow: "hidden",
                    gridColumn: i === 0 ? "span 2" : undefined,
                    position: "relative",
                  }}
                >
                  <div className="hg-sk" style={{ position: "absolute", inset: 0, borderRadius: 0, height: "100%", marginBottom: 0 }} />
                </div>
              ))}
            </div>
          ) : photos.length === 0 ? (
            <div className="hg-empty">
              <span>🖼</span>
              <p>Belum ada foto tersedia.</p>
            </div>
          ) : (
            <div className="hg-foto-grid">
              {photos.map((p, i) => (
                <article
                  key={p.id}
                  className={`hg-foto-card ${i === 0 ? "hg-foto-card--featured" : ""}`}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.judul}
                      loading="lazy"
                      className="hg-foto-img"
                    />
                  ) : (
                    <div className="hg-foto-no-img">🖼</div>
                  )}
                  <div className="hg-foto-overlay">
                    <p className="hg-foto-title">{p.judul}</p>
                    {p.tanggal && <p className="hg-foto-date">{p.tanggal}</p>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal video */}
      {activeVideo && (
        <VideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  );
}