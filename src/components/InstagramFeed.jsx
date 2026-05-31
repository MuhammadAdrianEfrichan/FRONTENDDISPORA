import { useEffect, useRef } from "react";
import "./InstagramFeed.css";

const IG_USERNAME = "dispora_provsumbar";
const IG_URL      = `https://www.instagram.com/${IG_USERNAME}/`;
const ELFSIGHT_APP_ID = "00aead19-778a-4656-a40d-8fac18df1631";

export default function InstagramFeed() {
  const scriptLoaded = useRef(false);

  useEffect(() => {
    if (scriptLoaded.current || !ELFSIGHT_APP_ID) return;
    const existing = document.querySelector('script[src*="elfsight"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src   = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
      scriptLoaded.current = true;
    }
  }, []);

  return (
    <section className="ig-section">
      {/* Background dekorasi */}
      <div className="ig-bg-grad" />
      <div className="ig-deco-ring ig-deco-ring-1" />
      <div className="ig-deco-ring ig-deco-ring-2" />

      <div className="ig-inner">

        {/* ── HEADER ── */}
        <div className="ig-header">
          <div className="ig-header-left">
            {/* Instagram icon gradient */}
            <div className="ig-icon-wrap">
              <svg viewBox="0 0 24 24" className="ig-icon" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="6" ry="6"
                  stroke="url(#igGrad)" strokeWidth="2" fill="none"/>
                <circle cx="12" cy="12" r="4.5"
                  stroke="url(#igGrad)" strokeWidth="2" fill="none"/>
                <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igGrad)"/>
                <defs>
                  <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#f9a825"/>
                    <stop offset="40%"  stopColor="#e91e63"/>
                    <stop offset="100%" stopColor="#9c27b0"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div>
              <h2 className="ig-title">
                Instagram
                <span className="ig-title-accent"> DISPORA</span>
              </h2>
            </div>
          </div>

          <a
            href={IG_URL}
            target="_blank"
            rel="noreferrer"
            className="ig-follow-btn"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="6" ry="6"
                stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="12" cy="12" r="4.5"
                stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
            </svg>
            Ikuti @{IG_USERNAME}
          </a>
        </div>

        {/* ── WIDGET CONTAINER ── */}
        <div className="ig-widget-wrap">
          {ELFSIGHT_APP_ID ? (
            /* Elfsight widget — muncul setelah ID diisi */
            <div className={`elfsight-app-${ELFSIGHT_APP_ID}`}
              data-elfsight-app-lazy />
          ) : (
            /* Placeholder — tampil sebelum Elfsight dikonfigurasi */
            <div className="ig-placeholder">
              <div className="ig-placeholder-grid">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="ig-placeholder-card">
                    <div className="ig-placeholder-img">
                      <div className="ig-placeholder-shimmer" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="ig-placeholder-notice">
                <div className="ig-notice-icon">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="6"
                      stroke="url(#igGrad2)" strokeWidth="1.8" fill="none"/>
                    <circle cx="12" cy="12" r="4.5"
                      stroke="url(#igGrad2)" strokeWidth="1.8" fill="none"/>
                    <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igGrad2)"/>
                    <defs>
                      <linearGradient id="igGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%"   stopColor="#f9a825"/>
                        <stop offset="40%"  stopColor="#e91e63"/>
                        <stop offset="100%" stopColor="#9c27b0"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div>
                  <p className="ig-notice-title">Konfigurasi Widget Instagram</p>
                  <p className="ig-notice-steps">
                    1. Daftar gratis di <strong>elfsight.com</strong><br/>
                    2. Buat Instagram Feed Widget → pilih <strong>@{IG_USERNAME}</strong><br/>
                    3. Copy App ID dan isi <code>ELFSIGHT_APP_ID</code> di file ini
                  </p>
                </div>
                <a href="https://elfsight.com/instagram-feed-widget/"
                  target="_blank" rel="noreferrer" className="ig-notice-btn">
                  Buat Widget Gratis →
                </a>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}