import { useState, useEffect } from "react";
import "./KalenderKegiatan.css";

const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const kategoriColor = {
  Olahraga:   "#FF7733",
  Kepemudaan: "#B9BBB6",
};

const DEFAULT_COLOR = "#FF7733";

// ── Helper: ubah format tanggal API → "YYYY-MM-DD" ──────────────────────────
// API mungkin mengembalikan "9 Maret 2026 08:00:00" atau "2026-03-09T08:00:00"
function parseAPIDate(raw) {
  if (!raw) return null;

  // Sudah ISO format
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);

  // Format "9 Maret 2026 ..." (bahasa Indonesia)
  const bulanID = {
    Januari: "01", Februari: "02", Maret: "03", April: "04",
    Mei: "05", Juni: "06", Juli: "07", Agustus: "08",
    September: "09", Oktober: "10", November: "11", Desember: "12",
  };
  const match = raw.match(/(\d{1,2})\s+(\w+)\s+(\d{4})/);
  if (match) {
    const [, d, bln, y] = match;
    const m = bulanID[bln];
    if (m) return `${y}-${m}-${String(d).padStart(2, "0")}`;
  }
  return null;
}

// ── Normalisasi satu item dari API ke format internal ────────────────────────
function normalizeAgenda(item) {
  return {
    tanggal:    parseAPIDate(item.tanggal || item.created_at || item.date),
    judul:      item.title   || item.judul   || item.nama    || "Kegiatan",
    lokasi:     item.lokasi  || item.tempat  || item.location || "-",
    waktu:      item.waktu   || item.jam     || item.time     || "-",
    kategori:   item.category|| item.kategori|| "Agenda",
    keterangan: item.keterangan || item.description || item.isi || "-",
    gambar:     item.gambar  || item.image   || null,
    slug:       item.slug    || null,
  };
}

function KalenderKegiatan() {
  const [currentDate,   setCurrentDate]   = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [kegiatan,      setKegiatan]      = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState(null);

  const year      = currentDate.getFullYear();
  const month     = currentDate.getMonth();
  const today     = new Date();
  const firstDay  = new Date(year, month, 1).getDay();
  const lastDate  = new Date(year, month + 1, 0).getDate();
  const monthName = currentDate.toLocaleString("id-ID", { month: "long" });

  // ── Fetch data dari API ────────────────────────────────────────────────────
  useEffect(() => {
    const fetchAgenda = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://api-web.sumbarprov.go.id/api/agenda/2612");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        // Tangani berbagai kemungkinan struktur respons API:
        // { data: [...] } atau langsung array [...]
        const rawList = Array.isArray(json) ? json : (json.data ?? []);
        const normalized = rawList
          .map(normalizeAgenda)
          .filter((item) => item.tanggal !== null); // buang item tanpa tanggal valid

        setKegiatan(normalized);
      } catch (err) {
        setError("Gagal memuat data agenda. Silakan coba lagi.");
        console.error("Fetch agenda error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAgenda();
  }, []); // Fetch sekali saat komponen mount
  // Jika ingin re-fetch setiap ganti bulan, tambahkan [year, month] sebagai dependency

  const prevMonth = () => { setCurrentDate(new Date(year, month - 1, 1)); setSelectedEvent(null); };
  const nextMonth = () => { setCurrentDate(new Date(year, month + 1, 1)); setSelectedEvent(null); };

  // ── Bangun sel kalender ───────────────────────────────────────────────────
  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`e${i}`} className="kal-empty" />);
  }

  for (let d = 1; d <= lastDate; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const event   = kegiatan.find((k) => k.tanggal === dateStr);
    const isToday    = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
    const isSelected = selectedEvent?.tanggal === dateStr;
    const isSun      = (firstDay + d - 1) % 7 === 0;
    const eventColor = event ? (kategoriColor[event.kategori] || DEFAULT_COLOR) : DEFAULT_COLOR;

    cells.push(
      <button
        key={d}
        type="button"
        className={[
          "kal-day",
          event      ? "kal-has-event" : "",
          isSelected ? "kal-selected"  : "",
          isToday    ? "kal-today"     : "",
          isSun      ? "kal-sunday"    : "",
        ].join(" ")}
        onClick={() => event && setSelectedEvent(event)}
      >
        <span className="kal-day-num">{d}</span>
        {isToday && <span className="kal-today-badge">Hari ini</span>}
        {event && (
          <span
            className="kal-event-pill"
            style={{ borderLeftColor: eventColor }}
          >
            {event.judul}
          </span>
        )}
      </button>
    );
  }

  // ── Kegiatan bulan berjalan ───────────────────────────────────────────────
  const upcomingEvents = kegiatan
    .filter((k) => {
      const d = new Date(k.tanggal);
      return d.getFullYear() === year && d.getMonth() === month;
    })
    .sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

  return (
    <section className="kal-section">
      <div className="kal-deco-circle kal-deco-1" />
      <div className="kal-deco-circle kal-deco-2" />
      <div className="kal-deco-dots" />

      {/* ── HEADER ── */}
      <div className="kal-header-row">
        <div>
          <span className="kal-kicker-line" />
          <span className="kal-kicker"> 📅 Agenda Kegiatan</span>
        </div>
        <div className="kal-nav">
          <button className="kal-nav-btn" onClick={prevMonth} type="button" aria-label="Bulan sebelumnya">‹</button>
          <div className="kal-nav-label">
            <span className="kal-nav-month">{monthName}</span>
            <span className="kal-nav-year">{year}</span>
          </div>
          <button className="kal-nav-btn" onClick={nextMonth} type="button" aria-label="Bulan berikutnya">›</button>
        </div>
      </div>

      {/* ── STATUS LOADING / ERROR ── */}
      {loading && (
        <div className="kal-status">
          <span className="kal-spinner" /> Memuat data agenda...
        </div>
      )}
      {error && !loading && (
        <div className="kal-status kal-status-error">⚠️ {error}</div>
      )}

      {/* ── LAYOUT ── */}
      {!loading && !error && (
        <div className="kal-layout">

          {/* Kalender */}
          <div className="kal-grid-wrap">
            <div className="kal-legend">
              <span className="kal-legend-item"><span className="kal-legend-dot" style={{background:"#FF7733"}} />Olahraga</span>
              <span className="kal-legend-item"><span className="kal-legend-dot" style={{background:"#B9BBB6"}} />Kepemudaan</span>
              <span className="kal-legend-item kal-legend-today"><span className="kal-legend-dot kal-legend-dot-today" />Hari Ini</span>
            </div>
            <div className="kal-grid">
              {HARI.map((h) => (
                <div key={h} className={`kal-day-name ${h === "Min" ? "kal-sunday" : ""}`}>{h}</div>
              ))}
              {cells}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="kal-sidebar">

            {/* Detail kegiatan */}
            <div className="kal-info-card">
              <div className="kal-info-header">
                <span className="kal-info-title">📋 Detail Kegiatan</span>
              </div>
              {selectedEvent ? (
                <div className="kal-info-body">
                  <span
                    className="kal-info-kategori"
                    style={{
                      background:   `${kategoriColor[selectedEvent.kategori] || DEFAULT_COLOR}22`,
                      color:         kategoriColor[selectedEvent.kategori]   || DEFAULT_COLOR,
                      borderColor:  `${kategoriColor[selectedEvent.kategori] || DEFAULT_COLOR}55`,
                    }}
                  >
                    {selectedEvent.kategori}
                  </span>

                  {/* Gambar jika ada */}
                  {selectedEvent.gambar && (
                    <img
                      src={`https://api-web.sumbarprov.go.id${selectedEvent.gambar}`}
                      alt={selectedEvent.judul}
                      className="kal-info-img"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  )}

                  <p className="kal-info-event-name">{selectedEvent.judul}</p>
                  <p className="kal-info-event-date">
                    🗓{" "}
                    {new Date(selectedEvent.tanggal).toLocaleDateString("id-ID", {
                      weekday: "long", day: "2-digit", month: "long", year: "numeric",
                    })}
                  </p>
                  <div className="kal-info-row">
                    <div className="kal-info-field">
                      <span className="kal-info-label">📍 Lokasi</span>
                      <span className="kal-info-value">{selectedEvent.lokasi}</span>
                    </div>
                    <div className="kal-info-field">
                      <span className="kal-info-label">⏰ Waktu</span>
                      <span className="kal-info-value">{selectedEvent.waktu}</span>
                    </div>
                  </div>
                  <div className="kal-info-field">
                    <span className="kal-info-label">📝 Keterangan</span>
                    <span className="kal-info-value">{selectedEvent.keterangan}</span>
                  </div>
                </div>
              ) : (
                <div className="kal-info-empty">
                  <div className="kal-info-empty-icon">🗓</div>
                  <p>Klik tanggal bertanda untuk melihat detail kegiatan.</p>
                </div>
              )}
            </div>

            {/* Kegiatan bulan ini */}
            <div className="kal-upcoming">
              <div className="kal-upcoming-title">🔔 Kegiatan Bulan Ini</div>
              {upcomingEvents.length > 0 ? (
                <div className="kal-upcoming-list">
                  {upcomingEvents.map((ev, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`kal-upcoming-item ${selectedEvent?.tanggal === ev.tanggal ? "kal-upcoming-active" : ""}`}
                      onClick={() => setSelectedEvent(ev)}
                    >
                      <div
                        className="kal-upcoming-strip"
                        style={{ background: kategoriColor[ev.kategori] || DEFAULT_COLOR }}
                      />
                      <div className="kal-upcoming-content">
                        <span className="kal-upcoming-judul">{ev.judul}</span>
                        <span className="kal-upcoming-meta">
                          {new Date(ev.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                          {" · "}{ev.waktu}
                        </span>
                      </div>
                      <span className="kal-upcoming-arrow">›</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="kal-upcoming-empty">Tidak ada kegiatan bulan ini.</p>
              )}
            </div>

          </aside>
        </div>
      )}
    </section>
  );
}

export default KalenderKegiatan;