import { useEffect, useState } from "react";
import "./InfoMedali.css";

const BASE_URL    = import.meta.env.VITE_API_URL || "";
const INSTANSI_ID = 2612;

const targetData = [
  { jenis: "Emas",     jumlah: 12, icon: "🥇", color: "#d4af37" },
  { jenis: "Perak",    jumlah: 8,  icon: "🥈", color: "#B9BBB6" },
  { jenis: "Perunggu", jumlah: 5,  icon: "🥉", color: "#c87941" },
];

const achievements = [
  { tahun: "2024", event: "PON XXI Aceh–Sumut",        medali: "🥇 5 Emas · 🥈 3 Perak · 🥉 2 Perunggu" },
  { tahun: "2023", event: "Porwil Sumatera IX",         medali: "🥇 4 Emas · 🥈 3 Perak · 🥉 2 Perunggu" },
  { tahun: "2022", event: "Kejurnas Atletik Nasional",  medali: "🥇 3 Emas · 🥈 2 Perak · 🥉 1 Perunggu" },
];

// ── Normalisasi field atlet dari API ─────────────────────────
function normalizeAtlet(item) {
  // Sesuaikan field di bawah dengan response API kamu
  const nama =
    item.nama        ||
    item.name        ||
    item.nama_atlet  ||
    item.nama_lengkap||
    "–";

  const cabor =
    item.cabor               ||
    item.cabang_olahraga     ||
    item.cabang              ||
    item.kategori            ||
    "–";

  // Kalau API return angka emas langsung
  let medali = "–";
  if (item.total_emas !== undefined) {
    medali = `${item.total_emas} Emas`;
  } else if (item.jumlah_emas !== undefined) {
    medali = `${item.jumlah_emas} Emas`;
  } else if (item.medali) {
    medali = item.medali;
  } else if (item.emas !== undefined) {
    medali = `${item.emas} Emas`;
  }

  return { nama, cabor, medali };
}

function InfoMedali() {
  // ── State animasi medali ──
  const [data, setData]           = useState(targetData.map((d) => ({ ...d, jumlah: 0 })));
  const [activeTab, setActiveTab] = useState("chart");

  // ── State Top Atlet dari API ──
  const [topAtlet,      setTopAtlet]      = useState([]);
  const [loadingAtlet,  setLoadingAtlet]  = useState(false);
  const [errorAtlet,    setErrorAtlet]    = useState(false);

  // ── Animasi counter medali ──
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((item, i) => {
          if (item.jumlah < targetData[i].jumlah)
            return { ...item, jumlah: item.jumlah + 1 };
          return item;
        })
      );
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // ── Fetch Top Atlet dari API ──
  useEffect(() => {
    const fetchTopAtlet = async () => {
      try {
        setLoadingAtlet(true);
        setErrorAtlet(false);

        const res = await fetch(`${BASE_URL}/api/top-atlet/${INSTANSI_ID}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        // Debug — lihat struktur response di console
        console.log("[TopAtlet] Response API:", json);

        const raw  = json.data || json.results || json || [];
        const list = Array.isArray(raw) ? raw : [];

        setTopAtlet(list.map(normalizeAtlet));
      } catch (err) {
        console.error("[TopAtlet] Gagal fetch:", err);
        setErrorAtlet(true);
      } finally {
        setLoadingAtlet(false);
      }
    };

    fetchTopAtlet();
  }, []);

  const total    = data.reduce((acc, d) => acc + d.jumlah, 0);
  const maxMedal = Math.max(...targetData.map((d) => d.jumlah));

  return (
    <section className="medal-section">
      {/* Decorative bg shapes */}
      <div className="medal-bg-circle medal-bg-circle-1" />
      <div className="medal-bg-circle medal-bg-circle-2" />
      <div className="medal-dot-grid" />

      {/* ── HEADER ── */}
      <div className="medal-header">
        <div>
          <p className="medal-kicker">⚡ Data Prestasi Olahraga</p>
          <h2 className="medal-title">Perolehan Medali Atlet DISPORA</h2>
          <p className="medal-desc">
            Rekap prestasi atlet binaan Dinas Pemuda dan Olahraga Provinsi
            Sumatera Barat di berbagai event nasional.
          </p>
        </div>
        <div className="medal-summary-box">
          <div className="medal-summary-item">
            <span className="medal-summary-label">Total Medali</span>
            <span className="medal-summary-value">{total}</span>
          </div>
          <div className="medal-summary-divider" />
          <div className="medal-summary-item">
            <span className="medal-summary-label">Event Diikuti</span>
            <span className="medal-summary-value">12</span>
          </div>
        </div>
      </div>

      {/* ── MEDAL CARDS ── */}
      <div className="medal-cards-row">
        {data.map((item, i) => (
          <div key={i} className={`medal-card medal-card-${item.jenis.toLowerCase()}`}>
            <div className="medal-card-glow" />
            <div className="medal-card-top">
              <span className="medal-icon">{item.icon}</span>
              <span className="medal-card-badge">{item.jenis}</span>
            </div>
            <div className="medal-card-count">{item.jumlah}</div>
            <div className="medal-card-bar">
              <div
                className="medal-card-bar-fill"
                style={{ width: `${(item.jumlah / maxMedal) * 100}%` }}
              />
            </div>
            <span className="medal-card-pct">
              {total > 0 ? Math.round((item.jumlah / total) * 100) : 0}% dari total
            </span>
          </div>
        ))}

        {/* Total card */}
        <div className="medal-card medal-card-total">
          <div className="medal-card-glow" />
          <div className="medal-card-top">
            <span className="medal-icon">🏆</span>
            <span className="medal-card-badge">Keseluruhan</span>
          </div>
          <div className="medal-card-count">{total}</div>
          <div className="medal-card-bar">
            <div className="medal-card-bar-fill" style={{ width: "100%" }} />
          </div>
          <span className="medal-card-pct">Semua Kategori</span>
        </div>
      </div>

      {/* ── BOTTOM PANEL ── */}
      <div className="medal-bottom">

        {/* Chart + Tab */}
        <div className="medal-panel medal-panel-chart">
          <div className="medal-tabs">
            <button
              className={`medal-tab ${activeTab === "chart" ? "active" : ""}`}
              onClick={() => setActiveTab("chart")}
            >
              📊 Distribusi
            </button>
            <button
              className={`medal-tab ${activeTab === "atlet" ? "active" : ""}`}
              onClick={() => setActiveTab("atlet")}
            >
              🏅 Top Atlet
            </button>
          </div>

          {/* ── TAB: CHART ── */}
          {activeTab === "chart" && (
            <div className="medal-chart-wrap">
              <div className="medal-chart">
                {targetData.map((item, i) => (
                  <div key={i} className="chart-bar-group">
                    <div className="chart-bar-value">
                      {data[i]?.jumlah}
                    </div>
                    <div className="chart-bar-outer">
                      <div
                        className={`chart-bar chart-bar-${item.jenis.toLowerCase()}`}
                        style={{
                          height: `${(item.jumlah / maxMedal) * 140}px`,
                        }}
                      />
                    </div>
                    <span className="chart-bar-label">
                      {item.icon} {item.jenis}
                    </span>
                  </div>
                ))}
              </div>
              <p className="medal-chart-note">
                * Data diperbarui berdasarkan hasil kompetisi resmi DISPORA Sumbar
              </p>
            </div>
          )}

          {/* ── TAB: TOP ATLET (dari API) ── */}
          {activeTab === "atlet" && (
            <div className="medal-atlet-list">

              {/* Loading skeleton */}
              {loadingAtlet && (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="medal-atlet-row medal-atlet-skeleton">
                    <div className="medal-atlet-rank">#{i + 1}</div>
                    <div className="medal-atlet-info">
                      <span className="medal-atlet-name skeleton-bar" style={{ width: "120px" }} />
                      <span className="medal-atlet-cabor skeleton-bar" style={{ width: "80px" }} />
                    </div>
                    <div className="medal-atlet-medali skeleton-bar" style={{ width: "60px" }} />
                  </div>
                ))
              )}

              {/* Error state */}
              {!loadingAtlet && errorAtlet && (
                <div className="medal-atlet-error">
                  <span>⚠️</span>
                  <p>Gagal memuat data atlet.</p>
                  <button
                    onClick={() => {
                      setErrorAtlet(false);
                      setLoadingAtlet(true);
                      fetch(`${BASE_URL}/api/top-atlet/${INSTANSI_ID}`)
                        .then(r => r.json())
                        .then(json => {
                          const raw  = json.data || json.results || json || [];
                          const list = Array.isArray(raw) ? raw : [];
                          setTopAtlet(list.map(normalizeAtlet));
                        })
                        .catch(() => setErrorAtlet(true))
                        .finally(() => setLoadingAtlet(false));
                    }}
                  >
                    🔄 Coba lagi
                  </button>
                </div>
              )}

              {/* Empty state */}
              {!loadingAtlet && !errorAtlet && topAtlet.length === 0 && (
                <div className="medal-atlet-empty">
                  <span>🏅</span>
                  <p>Data atlet tidak tersedia</p>
                </div>
              )}

              {/* Data dari API */}
              {!loadingAtlet && !errorAtlet && topAtlet.length > 0 &&
                topAtlet.map((atlet, i) => (
                  <div key={i} className="medal-atlet-row">
                    <div className="medal-atlet-rank">#{i + 1}</div>
                    <div className="medal-atlet-info">
                      <span className="medal-atlet-name">{atlet.nama}</span>
                      <span className="medal-atlet-cabor">{atlet.cabor}</span>
                    </div>
                    <div className="medal-atlet-medali">{atlet.medali}</div>
                  </div>
                ))
              }

            </div>
          )}
        </div>

        {/* Timeline achievements */}
        <div className="medal-panel medal-panel-timeline">
          <div className="medal-panel-title">🏟️ Riwayat Event</div>
          <div className="medal-timeline">
            {achievements.map((item, i) => (
              <div key={i} className="medal-timeline-item">
                <div className="medal-timeline-year">{item.tahun}</div>
                <div className="medal-timeline-dot" />
                <div className="medal-timeline-content">
                  <div className="medal-timeline-event">{item.event}</div>
                  <div className="medal-timeline-medali">{item.medali}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default InfoMedali;