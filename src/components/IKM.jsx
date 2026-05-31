import { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./IKM.css";

ChartJS.register(ArcElement, Tooltip, Legend);

/* ── Format angka rupiah ── */
function fmt(n) {
  if (!n && n !== 0) return "—";
  return Number(n).toLocaleString("id-ID");
}

/* ── Donut Chart kecil ── */
function MiniDonut({ persen }) {
  const data = {
    datasets: [{
      data: [persen, Math.max(0, 100 - persen)],
      backgroundColor: ["#e05c2a", "#e8e8e8"],
      borderWidth: 0,
    }],
  };
  const opts = {
    cutout: "72%",
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    maintainAspectRatio: false,
    animation: { duration: 900 },
  };
  return (
    <div className="ikm2-donut-wrap">
      <Doughnut data={data} options={opts} />
      <div className="ikm2-donut-center">
        <span className="ikm2-donut-pct">{Number(persen).toFixed(1)}%</span>
        <span className="ikm2-donut-sub">Realisasi</span>
      </div>
    </div>
  );
}

export default function IKMRealisasi() {
  /* ── IKM state ── */
  const [ikmYear, setIkmYear] = useState("Semester 1 (Jan-Jun)");

  /* ── Realisasi state ── */
  const [realYear,   setRealYear]   = useState("2026");
  const [pagu,       setPagu]       = useState(0);
  const [realisasi,  setRealisasi]  = useState(0);
  const [persen,     setPersen]     = useState(0);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [realLoad,   setRealLoad]   = useState(true);

  /* ── Fetch Realisasi ── */
  const fetchRealisasi = async (tahun) => {
    setRealLoad(true);
    try {
      const res  = await fetch(
        `https://admin-dashboard.sumbarprov.go.id/api/simbangda/getlistrealisasibelanjaopd/${tahun}`
      );
      const json = await res.json();
      const list = Array.isArray(json)
        ? json
        : (json?.result?.data || json?.data || json?.results || []);

      const opd = list.find(i =>
        (i.singkatan_skpd || "").toUpperCase().includes("DISPORA") ||
        (i.skpd           || "").toUpperCase().includes("PEMUDA DAN OLAHRAGA")
      );

      if (opd) {
        setPagu(Number(opd.pagu || 0));
        setRealisasi(Number(opd.rp_realisasi_keuangan || 0));
        setPersen(parseFloat(opd.persen_realisasi_keuangan || 0));
        setLastUpdate(opd.updated_at || opd.tanggal || null);
      } else {
        setPagu(0); setRealisasi(0); setPersen(0);
      }
    } catch (e) {
      console.error("Realisasi error:", e);
    } finally {
      setRealLoad(false);
    }
  };

  useEffect(() => { fetchRealisasi(realYear); }, [realYear]);

  /* ── Data IKM statis ── */
  const ikm = {
    skor:      3.55,
    konversi:  88.75,
    nilai:     "A: Sangat baik",
    responden: 5,
    lakiLaki:  3,
    perempuan: 2,
    sumber:    "sepakat.sumbarprov.go.id",
  };

  const now = lastUpdate
    ? new Date(lastUpdate).toLocaleString("id-ID")
    : null;

  return (
    <div className="ikm2-section">

      {/* ── HEADER ── */}
      <div className="ikm2-section-header">
        <div className="ikm2-section-kicker">
          <span className="ikm2-kicker-line" />
          <span className="ikm2-kicker-icon">📊</span>
          <span className="ikm2-kicker-text">Indeks Kepuasan Masyarakat dan Realisasi Anggaran Belanja</span>
        </div>
      </div>

      {/* ── CARDS ── */}
      <div className="ikm2-wrapper">

        {/* ════ CARD KIRI — IKM ════ */}
        <div className="ikm2-card">
          <div className="ikm2-card-header">
            <h3 className="ikm2-card-title ikm2-title--green">
              Indeks Kepuasan Masyarakat
            </h3>
            <select
              className="ikm2-select"
              value={ikmYear}
              onChange={e => setIkmYear(e.target.value)}
            >
              <option>Semester 1 (Jan-Jun)</option>
              <option>Semester 2 (Jul-Des)</option>
            </select>
          </div>

          <div className="ikm2-values">
            <div className="ikm2-val-box">
              <span className="ikm2-val-label">IKM</span>
              <span className="ikm2-val-number">{ikm.skor}</span>
            </div>
            <div className="ikm2-val-box">
              <span className="ikm2-val-label">Konversi IKM</span>
              <span className="ikm2-val-number">{ikm.konversi}</span>
            </div>
            <div className="ikm2-val-box">
              <span className="ikm2-val-label">Nilai Layanan</span>
              <span className="ikm2-val-number ikm2-val-green">{ikm.nilai}</span>
            </div>
          </div>

          <div className="ikm2-responden">
            <p className="ikm2-responden-title">Data Responden ({ikm.responden})</p>
            <p className="ikm2-responden-row">
              Laki-laki: <strong>{ikm.lakiLaki}</strong>
              &nbsp;&nbsp; Perempuan: <strong>{ikm.perempuan}</strong>
            </p>
          </div>

          <p className="ikm2-sumber">*data diambil dari {ikm.sumber}</p>
        </div>

        {/* ════ CARD KANAN — Realisasi ════ */}
        <div className="ikm2-card">
          <div className="ikm2-card-header">
            <h3 className="ikm2-card-title ikm2-title--red">
              Realisasi Belanja Tahun {realYear}
            </h3>
            <select
              className="ikm2-select"
              value={realYear}
              onChange={e => setRealYear(e.target.value)}
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>

          {realLoad ? (
            <div className="ikm2-loading">Memuat data...</div>
          ) : (
            <>
              <div className="ikm2-legend">
                <span className="ikm2-legend-dot ikm2-dot--red" /> Realisasi
                <span className="ikm2-legend-dot ikm2-dot--gray" /> Sisa Pagu
              </div>
              <div className="ikm2-info-rows">
                <div className="ikm2-info-row">
                  <span className="ikm2-info-label">Pagu</span>
                  <span className="ikm2-info-value">{fmt(pagu)}</span>
                </div>
                <div className="ikm2-info-row">
                  <span className="ikm2-info-label">Realisasi</span>
                  <span className="ikm2-info-value">{fmt(realisasi)}</span>
                </div>
                <div className="ikm2-info-row">
                  <span className="ikm2-info-label">Persentase</span>
                  <span className="ikm2-info-value">{persen}%</span>
                </div>
              </div>
              <MiniDonut persen={persen} />
              <div className="ikm2-real-footer">
                {now && <p>Terakhir diperbarui: {now}</p>}
                <p>*sumber data SIMBANGDA Sumbar</p>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}