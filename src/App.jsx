import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home/Home";
import Sejarah from "./pages/Profil/Sejarah";
import VisiMisi from "./pages/Profil/VisiMisi";
import StrukturOrganisasi from "./pages/Profil/StrukturOrganisasi";
import BeritaUtama from "./pages/Berita/BeritaUtama";
import Foto from "./pages/Galery/Foto";
import Video from "./pages/Galery/Video";
import Pemberitahuan from "./pages/Informasi/Pemberitahuan";
import Download from "./pages/Informasi/Download";
import Kontak from "./pages/Kontak/Kontak";
import BidangOlahraga from "./pages/Kategori/BidangOlahraga";
import BidangPemberdayaanPemuda from "./pages/Kategori/BidangPemberdayaanPemuda";
import BidangPengembanganPemuda from "./pages/Kategori/BidangPengembanganPemuda";
import Sekretariat from "./pages/Kategori/Sekretariat";
import UPTD_PPLP from "./pages/Kategori/UPTD_PPLP";
import ProfilPPID from "./pages/PPID/ProfilPPID";
import InformasiBerkala from "./pages/PPID/InformasiBerkala";
import InformasiDikecualikan from "./pages/PPID/InformasiDikecualikan";
import PermohonanInformasi from "./pages/PPID/PermohonanInformasi";
import KeberatanInformasi from "./pages/PPID/KeberatanInformasi";
import InformasiSertaMerta from "./pages/PPID/InformasiSertaMerta";
import Maklumat from "./pages/PPID/Maklumat";
import TentangKami from "./pages/Profil/TentangKami";
import MakhlumatLayanan from "./pages/InformasiLayanan/MakhlumatLayanan";
import PengelolaanPengaduan from "./pages/InformasiLayanan/PengelolaanPengaduan";
import StandarPelayananPublik from "./pages/InformasiLayanan/StandarPelayananPublik";

function App() {
  useEffect(() => {
    fetch("https://api-web.sumbarprov.go.id/api/pages/logo_sumbar/2612")
      .then((res) => res.json())
      .then((json) => {
        const gambar = json.data.gambar;
        const logoUrl = "https://api-web.sumbarprov.go.id" + gambar;

        const link =
          document.querySelector("link[rel~='icon']") ||
          document.createElement("link");
        link.rel = "icon";
        link.href = logoUrl;
        document.head.appendChild(link);
      })
      .catch((err) => console.error("Gagal fetch favicon:", err));
  }, []);

  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/sejarah" element={<Sejarah />} />
          <Route path="/visi-misi" element={<VisiMisi />} />
          <Route path="/struktur" element={<StrukturOrganisasi />} />
          <Route path="/tentang-kami" element={<TentangKami />} />

          <Route path="/berita-utama" element={<BeritaUtama />} />

          <Route path="/bidangolahraga" element={<BidangOlahraga />} />
          <Route path="/bidangpemberdayaanpemuda" element={<BidangPemberdayaanPemuda />} />
          <Route path="/bidangpengembanganpemuda" element={<BidangPengembanganPemuda />} />
          <Route path="/Sekretariat" element={<Sekretariat />} />
          <Route path="/UPTD_PPLP" element={<UPTD_PPLP />} />

          <Route path="/maklumat-layanan" element={<MakhlumatLayanan />} />
          <Route path="/pengelolaan-pengaduan" element={<PengelolaanPengaduan />} />
          <Route path="/standar-pelayanan-publik" element={<StandarPelayananPublik />} />

          <Route path="/profil-PPID" element={<ProfilPPID />} />
          <Route path="/informasi-berkala" element={<InformasiBerkala />} />
          <Route path="/informasi-dikecualikan" element={<InformasiDikecualikan />} />
          <Route path="/informasi-sertamerta" element={<InformasiSertaMerta />} />
          <Route path="/keberatan-informasi" element={<KeberatanInformasi />} />
          <Route path="/permohonan-informasi" element={<PermohonanInformasi />} />
          <Route path="/maklumat" element={<Maklumat />} />

          <Route path="/foto" element={<Foto />} />
          <Route path="/video" element={<Video />} />

          <Route path="/pemberitahuan" element={<Pemberitahuan />} />
          <Route path="/download" element={<Download />} />

          <Route path="/kontak" element={<Kontak />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;