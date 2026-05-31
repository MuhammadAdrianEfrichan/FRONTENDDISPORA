import "./Footer.css";
import {
  FaMapMarkerAlt, FaEnvelope, FaPhoneAlt,
  FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaTiktok,
  FaArrowUp, FaExternalLinkAlt
} from "react-icons/fa";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Beranda",            to: "/" },
  { label: "Profil",             to: "/tentang-kami" },
  { label: "Berita Terkini",     to: "/berita-utama" },
  { label: "Jadwal Kegiatan",    to: "/kalender" },
  { label: "Galeri",             to: "/foto" },
  { label: "Kontak",             to: "/kontak" },
];

const socialLinks = [
  { icon: <FaFacebookF />,  label: "Facebook",  href: "#" },
  { icon: <FaInstagram />,  label: "Instagram", href: "#" },
  { icon: <FaTwitter />,    label: "Twitter",   href: "#" },
  { icon: <FaYoutube />,    label: "YouTube",   href: "#" },
  { icon: <FaTiktok />,     label: "TikTok",    href: "#" },
];

function Footer() {
  return (
    <footer className="footer">
      {/* Top accent */}
      <div className="footer-accent" />

      <div className="footer-body">

        {/* ── COL 1: Brand ── */}
        <div className="footer-col footer-col-brand">
          <div className="footer-brand">
            <img
              src="https://th.bing.com/th/id/OIP.gtbJiIrzDZsN7wGCLPEs7gHaHa?w=181&h=181&c=7&r=0&o=7&pid=1.7&rm=3"
              alt="Logo DISPORA"
              className="footer-logo-img"
            />
            <div>
              <h2 className="footer-brand-name">DISPORA</h2>
              <p className="footer-brand-sub">Provinsi Sumatera Barat</p>
            </div>
          </div>
          <p className="footer-brand-desc">
            Dinas Pemuda dan Olahraga Provinsi Sumatera Barat berkomitmen
            membina generasi muda dan mengembangkan olahraga berdaya saing
            tinggi demi kemajuan daerah.
          </p>

          {/* Social icons */}
          <div className="footer-socials">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="footer-social-btn"
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ── COL 2: Tautan Cepat ── */}
        <div className="footer-col">
          <h3 className="footer-col-title">Tautan Cepat</h3>
          <ul className="footer-nav-list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="footer-nav-link">
                  <span className="footer-nav-arrow">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── COL 3: Kontak ── */}
        <div className="footer-col">
          <h3 className="footer-col-title">Hubungi Kami</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <span className="footer-contact-icon"><FaMapMarkerAlt /></span>
              <span>
                Jl. M. Yunus, Lubuk Lintah,<br />
                Kec. Kuranji, Kota Padang,<br />
                Sumatera Barat 25151
              </span>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon"><FaPhoneAlt /></span>
              <a href="tel:075121512" className="footer-contact-link">(0751) 21512</a>
            </li>
            <li className="footer-contact-item">
              <span className="footer-contact-icon"><FaEnvelope /></span>
              <a href="mailto:dispora@sumbarprov.go.id" className="footer-contact-link">
                dispora@sumbarprov.go.id
              </a>
            </li>
          </ul>
        </div>

        {/* ── COL 4: Tautan Pemerintah ── */}
        <div className="footer-col">
          <h3 className="footer-col-title">Portal Pemerintah</h3>
          <ul className="footer-gov-list">
            {[
              { label: "Pemprov Sumatera Barat", href: "https://www.sumbarprov.go.id" },
              { label: "Portal Nasional RI",      href: "https://www.indonesia.go.id" },
              { label: "Kemenpora RI",            href: "https://www.kemenpora.go.id" },
              { label: "PPID Sumbar",             href: "#" },
            ].map((g) => (
              <li key={g.label}>
                <a
                  href={g.href}
                  className="footer-gov-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt className="footer-gov-icon" />
                  {g.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Jam Layanan */}
          <div className="footer-hours">
            <p className="footer-hours-title">🕐 Jam Layanan</p>
            <p className="footer-hours-text">Senin – Jumat</p>
            <p className="footer-hours-time">07.30 – 16.00 WIB</p>
          </div>
        </div>

      </div>

      {/* ── DIVIDER ── */}
      <div className="footer-divider" />

      {/* ── BOTTOM ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © 2026 Dinas Pemuda dan Olahraga Provinsi Sumatera Barat. Semua hak dilindungi.
        </p>
        <button
          className="footer-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
        >
          <FaArrowUp />
          <span>Ke Atas</span>
        </button>
      </div>
    </footer>
  );
}

export default Footer;