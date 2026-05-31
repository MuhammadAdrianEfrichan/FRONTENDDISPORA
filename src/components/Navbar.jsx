import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "./Navbar.css";

const API_LOGO = "https://api-web.sumbarprov.go.id/api/pages/logo_sumbar/2612";
const BASE_URL = "https://api-web.sumbarprov.go.id";

const menuItems = [
  { label: "Beranda", to: "/" },
  {
    label: "Profil",
    submenu: [
      { label: "Sejarah", to: "/sejarah" },
      { label: "Visi & Misi", to: "/visi-misi" },
      { label: "Struktur Organisasi", to: "/struktur" },
      { label: "Tentang Kami", to: "/tentang-kami" },
    ],
  },
  { label: "Berita", to: "/berita-utama" },
  {
    label: "Kategori",
    submenu: [
      { label: "Bidang Pemberdayaan Pemuda", to: "/bidangpemberdayaanpemuda" },
      { label: "Bidang Pengembangan Pemuda", to: "/bidangpengembanganpemuda" },
      { label: "Sekretariat", to: "/sekretariat" },
      { label: "UPTD PPLP", to: "/UPTD_PPLP" },
    ],
  },
  {
    label: "Galery",
    submenu: [
      { label: "Foto", to: "/foto" },
      { label: "Video", to: "/video" },
    ],
  },
  {
    label: "Informasi",
    submenu: [
      { label: "Pengumuman", to: "/pemberitahuan" },
      { label: "Download", to: "/download" },
    ],
  },
  {
    label: "Informasi Layanan",
    submenu: [
      { label: "Makhlumat Layanan", to: "/maklumat-layanan" },
      { label: "Pengelolaan Pengaduan", to: "/pengelolaan-pengaduan" },
      { label: "Standar Pelayanan Publik", to: "/standar-pelayanan-publik" },
    ],
  },
  {
    label: "PPID",
    submenu: [
      { label: "Profil PPID", to: "/profil-PPID" },
      { label: "Informasi Berkala", to: "/informasi-berkala" },
      { label: "Informasi Serta Merta", to: "/informasi-sertamerta" },
      { label: "Informasi Dikecualikan", to: "/informasi-dikecualikan" },
      { label: "Permohonan Informasi", to: "/permohonan-informasi" },
      { label: "Keberatan Informasi", to: "/keberatan-informasi" },
      { label: "Maklumat", to: "/maklumat" },
    ],
  },
  { label: "Kontak", to: "/kontak" },
];

/* ── Hook fetch logo dari API ─────────────────────────────── */
function useLogoAPI() {
  const [logoUrl, setLogoUrl] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res  = await fetch(API_LOGO);
        if (!res.ok) return;
        const json = await res.json();

        // Coba berbagai kemungkinan struktur respons API:
        // { data: { gambar: "/api/files/..." } }
        // { data: { logo: "..." } }
        // { gambar: "..." }
        const raw =
          json?.data?.gambar  ||
          json?.data?.logo    ||
          json?.data?.image   ||
          json?.gambar        ||
          json?.logo          ||
          json?.image         ||
          null;

        if (raw) {
          setLogoUrl(raw.startsWith("http") ? raw : `${BASE_URL}${raw}`);
        }
      } catch (e) {
        console.error("Gagal memuat logo:", e);
      }
    })();
  }, []);

  return logoUrl;
}

/* ── Desktop dropdown item ─────────────────────────────────── */
function DesktopMenuItem({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!item.submenu) {
    return (
      <li className="desktop-nav-item">
        <Link to={item.to} className="desktop-nav-link">
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="desktop-nav-item" ref={ref}>
      <button
        className="desktop-nav-link"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {item.label}
        <span className={`desktop-chevron ${open ? "open" : ""}`}>▾</span>
      </button>

      {open && (
        <ul className="desktop-dropdown">
          {item.submenu.map((sub) => (
            <li key={sub.to}>
              <Link
                to={sub.to}
                className="desktop-dropdown-link"
                onClick={() => setOpen(false)}
              >
                {sub.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/* ── Main Navbar ───────────────────────────────────────────── */
function Navbar() {
  const [isOpen,      setIsOpen]      = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const location = useLocation();
  const logoUrl  = useLogoAPI();

  useEffect(() => {
    setIsOpen(false);
    setOpenSubMenu(null);
  }, [location.pathname]);

  const toggleSubMenu = (menu) =>
    setOpenSubMenu(openSubMenu === menu ? null : menu);

  return (
    <div className="navbar-wrapper">
      <div className="navbar-topbar" />

      <div className="navbar-header">
        {/* ── Brand ── */}
        <div className="brand">
          {logoUrl ? (
            /* Logo dari API */
            <img
              src={logoUrl}
              alt="Logo DISPORA Sumatera Barat"
              className="logo"
              onError={(e) => {
                // Fallback ke logo default jika gambar gagal dimuat
                e.target.src =
                  "https://th.bing.com/th/id/OIP.gtbJiIrzDZsN7wGCLPEs7gHaHa?w=181&h=181&c=7&r=0&o=7&pid=1.7&rm=3";
              }}
            />
          ) : (
            /* Placeholder shimmer saat loading */
            <div className="logo logo-skeleton" aria-hidden="true" />
          )}
          <div className="brand-divider" />
          <div className="brand-text">
            <h1>DISPORA</h1>
            <p>Provinsi Sumatera Barat</p>
          </div>
        </div>

        {/* ── Desktop menu ── */}
        <nav className="desktop-nav" aria-label="Menu Utama">
          <ul className="desktop-nav-list">
            {menuItems.map((item) => (
              <DesktopMenuItem key={item.label} item={item} />
            ))}
          </ul>
        </nav>

        {/* ── Hamburger mobile ── */}
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
          role="button"
          tabIndex={0}
        >
          <span /><span /><span />
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <nav
        className={`mobile-menu-wrapper ${isOpen ? "open" : ""}`}
        aria-label="Menu Mobile"
      >
        <ul className="navbar-menu">
          {menuItems.map((item) =>
            !item.submenu ? (
              <li key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ) : (
              <li key={item.label}>
                <div
                  className="submenu-title"
                  onClick={() => toggleSubMenu(item.label)}
                  role="button"
                  tabIndex={0}
                >
                  <span>{item.label}</span>
                  <span className={`mobile-chevron ${openSubMenu === item.label ? "open" : ""}`}>
                    ▾
                  </span>
                </div>
                {openSubMenu === item.label && (
                  <ul className="submenu">
                    {item.submenu.map((sub) => (
                      <li key={sub.to}>
                        <Link to={sub.to}>{sub.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;