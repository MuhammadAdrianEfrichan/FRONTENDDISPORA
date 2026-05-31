import { useState, useEffect } from "react";
import axios from "axios";
import "./Sejarah.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

// ── Data statis sebagai fallback jika API kosong ──────────────
const sejarahFallback = [
  {
    tahun: "1950-an",
    judul: "Cikal Bakal Organisasi Kepemudaan",
    isi: `Setelah kemerdekaan Indonesia, berbagai organisasi kepemudaan di Sumatera Barat mulai tumbuh dan berkembang secara sporadis. Pemuda Minangkabau aktif berperan dalam perjuangan kemerdekaan dan kemudian beralih ke pembangunan daerah. Pada era ini, urusan kepemudaan masih dikelola secara informal oleh berbagai organisasi masyarakat dan pemerintah daerah Provinsi Sumatera Barat.`,
  },
  {
    tahun: "1960–1970",
    judul: "Pembentukan Struktur Pemerintahan Daerah",
    isi: `Seiring dengan perkembangan struktur pemerintahan Republik Indonesia, urusan kepemudaan dan olahraga mulai diintegrasikan ke dalam unit-unit kerja di lingkungan Pemerintah Daerah Provinsi Sumatera Barat. Pemerintah pusat melalui Departemen Pendidikan dan Kebudayaan turut mengkoordinasikan kegiatan olahraga dan kepemudaan di tingkat provinsi.`,
  },
  {
    tahun: "1974",
    judul: "Era Kantor Wilayah Olahraga & Pemuda",
    isi: `Berdasarkan kebijakan pemerintah pusat, dibentuk Kantor Wilayah Departemen Pendidikan dan Kebudayaan yang menangani bidang pemuda dan olahraga di Sumatera Barat. Lembaga ini menjadi wadah koordinasi resmi pertama yang secara khusus mengurus pembinaan pemuda dan pengembangan olahraga di tingkat provinsi.`,
  },
  {
    tahun: "1983–1998",
    judul: "Era KONI & Kanwil",
    isi: `Selama era Orde Baru, urusan olahraga dikoordinasikan melalui KONI Daerah Sumatera Barat, sementara pembinaan kepemudaan berada di bawah Kantor Wilayah Departemen Pemuda dan Olahraga. Berbagai prestasi olahraga mulai diraih atlet Sumatera Barat di tingkat nasional.`,
  },
  {
    tahun: "2001",
    judul: "Otonomi Daerah & Pembentukan Dinas",
    isi: `Pasca reformasi dan dengan diberlakukannya Undang-Undang Otonomi Daerah Nomor 22 Tahun 1999, Pemerintah Provinsi Sumatera Barat membentuk Dinas Pemuda dan Olahraga sebagai satuan kerja perangkat daerah (SKPD) yang definitif.`,
  },
  {
    tahun: "2016",
    judul: "Penguatan Kelembagaan Era Baru",
    isi: `Berdasarkan Peraturan Daerah Provinsi Sumatera Barat Nomor 8 Tahun 2016, Dinas Pemuda dan Olahraga Provinsi Sumatera Barat dikukuhkan kembali dengan tugas pokok membantu Gubernur melaksanakan urusan pemerintahan di bidang kepemudaan dan olahraga.`,
  },
  {
    tahun: "2021–Sekarang",
    judul: "Transformasi Digital & Prestasi Gemilang",
    isi: `Dinas Pemuda dan Olahraga Provinsi Sumatera Barat terus bertransformasi mengikuti perkembangan zaman dengan mengintegrasikan teknologi digital dalam pelayanan dan pembinaan. Berbagai program inovatif diluncurkan untuk mendukung wirausaha muda dan peningkatan prestasi atlet Sumbar.`,
  },
];

// ── Parse konten HTML/teks dari API menjadi paragraf ─────────
// API /pages biasanya mengembalikan satu halaman dengan field isi/konten
// berupa HTML. Kita tampilkan isi HTML-nya langsung (dangerouslySetInnerHTML).
function normalizePageData(raw) {
  if (!raw) return null;

  // Coba berbagai kemungkinan field nama & konten
  const judul =
    raw.judul       || raw.title      || raw.nama       ||
    raw.nama_halaman || raw.page_title || "Sejarah DISPORA Sumatera Barat";

  const isi =
    raw.isi         || raw.konten     || raw.content    ||
    raw.isi_halaman || raw.body       || raw.deskripsi  || "";

  const updatedAt =
    raw.updated_at  || raw.tanggal    || raw.date       || "";

  return { judul, isi, updatedAt };
}

// ── Skeleton ─────────────────────────────────────────────────
function SkeletonTimeline() {
  return (
    <div className="timeline-container">
      <div className="timeline-line" />
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}>
          <div className="timeline-dot sk-dot">
            <span style={{ opacity: 0 }}>----</span>
          </div>
          <div className="timeline-card sk-card">
            <div className="sejarah-sk" style={{ width: "30%", height: 13, borderRadius: 4, marginBottom: 10 }} />
            <div className="sejarah-sk" style={{ width: "70%", height: 18, borderRadius: 4, marginBottom: 14 }} />
            <div className="sejarah-sk" style={{ width: "100%", height: 12, borderRadius: 4, marginBottom: 6 }} />
            <div className="sejarah-sk" style={{ width: "90%",  height: 12, borderRadius: 4, marginBottom: 6 }} />
            <div className="sejarah-sk" style={{ width: "80%",  height: 12, borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Sejarah() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [visible,     setVisible]     = useState(false);
  const [pageData,    setPageData]    = useState(null);  // data dari API (single page)
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);

  // Tentukan apakah API mengembalikan konten HTML (single page)
  // atau array timeline — kita handle keduanya
  const [mode, setMode] = useState("timeline"); // "html" | "timeline"

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  useEffect(() => {
    const fetchSejarah = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/pages/sejarah/${INSTANSI_ID}`);

        // Struktur API: { data: { title, isi, gambar, created_at, ... } }
        const raw = res.data?.data || res.data || null;

        if (!raw?.isi) {
          setMode("timeline");
          return;
        }

        setPageData({
          judul:     raw.title      || raw.judul || "Sejarah DISPORA Sumatera Barat",
          isi:       raw.isi,
          updatedAt: raw.updated_at || raw.created_at || "",
        });
        setMode("html");

      } catch (err) {
        console.error("[Sejarah] Gagal fetch:", err);
        setError(true);
        setMode("timeline");
      } finally {
        setLoading(false);
      }
    };

    fetchSejarah();
  }, []);

  // Data yang ditampilkan di timeline
  const timelineData =
    mode === "timeline-api" && Array.isArray(pageData)
      ? pageData
      : sejarahFallback;

  return (
    <div className={`sejarah-root ${visible ? "visible" : ""}`}>

      {/* ── HEADER ── */}
      <div className="sejarah-header">
        <div className="header-accent-line" />
        <div className="header-content">
          <span className="header-label">Profil Lembaga</span>
          <h1 className="header-title">
            Sejarah Dinas Pemuda<br />dan Olahraga
          </h1>
          <p className="header-subtitle">Provinsi Sumatera Barat</p>
        </div>
        <div className="header-ornament">
          <svg viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 20 Q30 0 60 20 Q90 40 120 20" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.4"/>
            <path d="M0 20 Q30 40 60 20 Q90 0 120 20" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.2"/>
          </svg>
        </div>
      </div>

      {/* ── INTRO ── */}
      <div className="sejarah-intro">
        <div className="intro-border" />
        <p>
          Dinas Pemuda dan Olahraga Provinsi Sumatera Barat mempunyai tugas untuk membantu Gubernur
          melaksanakan urusan pemerintahan yang menjadi kewenangan Pemerintah Provinsi di bidang
          kepemudaan dan keolahragaan serta tugas pembantuan. Berikut adalah perjalanan sejarah
          lembaga ini dari masa ke masa.
        </p>
      </div>

      {/* ── LOADING ── */}
      {loading && <SkeletonTimeline />}

      {/* ── ERROR (tapi tetap tampilkan fallback) ── */}
      {!loading && error && (
        <div className="sejarah-notice">
          ⚠️ Konten sedang dimuat dari data statis. Periksa koneksi API.
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          MODE: HTML — konten dari CMS admin (rich text)
      ══════════════════════════════════════════════════ */}
      {!loading && mode === "html" && pageData?.isi && (
        <div className="sejarah-html-wrap">
          {pageData.judul && (
            <h2 className="sejarah-html-title">{pageData.judul}</h2>
          )}
          <div
            className="sejarah-html-content"
            dangerouslySetInnerHTML={{ __html: pageData.isi }}
          />
          {pageData.updatedAt && (
            <p className="sejarah-html-updated">
              Terakhir diperbarui:{" "}
              {new Date(pageData.updatedAt).toLocaleDateString("id-ID", {
                day: "2-digit", month: "long", year: "numeric",
              })}
            </p>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          MODE: TIMELINE — dari API atau fallback statis
      ══════════════════════════════════════════════════ */}
      {!loading && (mode === "timeline" || mode === "timeline-api") && (
        <div className="timeline-container">
          <div className="timeline-line" />
          {timelineData.map((item, idx) => (
            <div
              key={idx}
              className={`timeline-item ${idx % 2 === 0 ? "left" : "right"} ${activeIndex === idx ? "active" : ""}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div
                className="timeline-dot"
                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              >
                <span>{item.tahun}</span>
              </div>
              <div
                className="timeline-card"
                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              >
                <div className="card-year">{item.tahun}</div>
                <h3 className="card-title">{item.judul}</h3>
                <p className="card-body">{item.isi}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}