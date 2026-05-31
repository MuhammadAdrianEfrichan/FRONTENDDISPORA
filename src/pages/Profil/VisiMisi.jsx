import { useState, useEffect } from 'react';
import axios from 'axios';
import './VisiMisi.css';
import visiMisiImage from '../../assets/images/visi_misi.png';

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

function splitVisiMisi(html) {
  if (!html) return { visi: "", misi: "", full: "" };
  const parser   = new DOMParser();
  const doc      = parser.parseFromString(html, "text/html");
  const headings = doc.querySelectorAll("h1,h2,h3,h4,strong,b");
  let visiEl = null, misiEl = null;
  headings.forEach(el => {
    const t = el.textContent.toLowerCase().trim();
    if (!visiEl && t.includes("visi")) visiEl = el;
    if (!misiEl && t.includes("misi")) misiEl = el;
  });
  if (!visiEl && !misiEl) return { visi: "", misi: "", full: html };
  function collectSiblings(startEl, stopEl) {
    const parts = [];
    let el = startEl?.nextElementSibling;
    while (el) {
      if (stopEl && (el === stopEl || el.contains(stopEl))) break;
      parts.push(el.outerHTML);
      el = el.nextElementSibling;
    }
    return parts.join("");
  }
  const visiParent = visiEl?.closest("p,div,li") || visiEl;
  const misiParent = misiEl?.closest("p,div,li") || misiEl;
  const visi = collectSiblings(visiParent, misiParent) || visiEl?.parentElement?.innerHTML || "";
  const misi = collectSiblings(misiParent, null) || misiEl?.parentElement?.innerHTML || "";
  return { visi, misi, full: "" };
}

function SkeletonCard() {
  return (
    <div className="detail-card">
      <div className="vm-sk" style={{ width: "35%", height: 22, borderRadius: 4 }} />
      <div className="vm-sk" style={{ width: "100%", height: 14, borderRadius: 4, marginTop: 12 }} />
      <div className="vm-sk" style={{ width: "85%",  height: 14, borderRadius: 4, marginTop: 8 }} />
      <div className="vm-sk" style={{ width: "90%",  height: 14, borderRadius: 4, marginTop: 8 }} />
    </div>
  );
}

const VisiMisi = () => {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/pages/visi-misi/${INSTANSI_ID}`);
        const raw = res.data?.data || res.data || null;
        if (!raw?.isi) { setError(true); return; }
        const { visi, misi, full } = splitVisiMisi(raw.isi);
        setData({ visi, misi, full, updatedAt: raw.updated_at || raw.created_at || "" });
      } catch (err) {
        console.error("[VisiMisi] Gagal fetch:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const hasVisiMisi = data?.visi || data?.misi;

  return (
    <div className="visi-misi-page">

      {/* ── BANNER ── */}
      <section className="banner">
        <div className="banner-glow" />
        <div className="banner-texture" />
        <div className="banner-content">
          <span className="banner-kicker">PROFIL LEMBAGA</span>
          <div className="banner-kicker-line" />
          <h1>Visi dan Misi</h1>
          <p>Arah dan Tujuan Dinas Pemuda dan Olahraga</p>
        </div>
        <div className="banner-ornament">
          <svg viewBox="0 0 220 50" fill="none">
            <path d="M0 25 Q27 5 55 25 Q83 45 110 25 Q137 5 165 25 Q193 45 220 25"
              stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M0 25 Q27 45 55 25 Q83 5 110 25 Q137 45 165 25 Q193 5 220 25"
              stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5"/>
          </svg>
        </div>
      </section>

      {/* ── GAMBAR FULL WIDTH ── */}
      <div className="vm-hero-image">
        <img src={visiMisiImage} alt="Visi dan Misi Dispora Sumbar" />
        <div className="vm-hero-overlay" />
      </div>

      {/* ── CONTENT CARDS ── */}
      <section className="content">
        <div className="container">

          {/* Loading */}
          {loading && <><SkeletonCard /><SkeletonCard /></>}

          {/* Error fallback statis */}
          {!loading && error && <>
            <div className="detail-card visi-card">
              <h2>📌 Visi</h2>
              <p>Terwujudnya kepemudaan yang berkarakter, maju, mandiri dan berdaya saing serta keolahragaan yang membudaya dan berprestasi</p>
            </div>
            <div className="detail-card misi-card">
              <h2>🎯 Misi</h2>
              <ol className="misi-list">
                <li>Mewujudkan potensi sumber daya kepemudaan yang berkarakter, berkapasitas, Maju, Mandiri dan berdaya saing</li>
                <li>Mewujudkan Kepramukaan yang berkarakter, Maju dan Mandiri</li>
                <li>Mewujudkan potensi sumber daya keolahragaan yang membudaya dan berprestasi</li>
              </ol>
            </div>
          </>}

          {/* Data dari API — Visi & Misi terpisah */}
          {!loading && !error && hasVisiMisi && <>
            <div className="detail-card visi-card">
              <h2>📌 Visi</h2>
              <div className="vm-html-content" dangerouslySetInnerHTML={{ __html: data.visi }} />
            </div>
            <div className="detail-card misi-card">
              <h2>🎯 Misi</h2>
              <div className="vm-html-content" dangerouslySetInnerHTML={{ __html: data.misi }} />
            </div>
          </>}

          {/* Konten penuh (tidak terpisah) */}
          {!loading && !error && !hasVisiMisi && data?.full && (
            <div className="detail-card vm-full-card">
              <div className="vm-html-content" dangerouslySetInnerHTML={{ __html: data.full }} />
            </div>
          )}

          {/* Timestamp */}
          {!loading && !error && data?.updatedAt && (
            <p className="vm-updated">
              Terakhir diperbarui:{" "}
              {new Date(data.updatedAt).toLocaleDateString("id-ID", {
                day: "2-digit", month: "long", year: "numeric",
              })}
            </p>
          )}

        </div>
      </section>

    </div>
  );
};

export default VisiMisi;