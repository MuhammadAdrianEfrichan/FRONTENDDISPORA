import Hero from "../../components/Hero";
import Berita from "../../components/Berita";
import Pengumuman from "../../components/Pengumuman";
import KalenderKegiatan from "../../components/KalenderKegiatan";
import HomeGallery from "../../components/HomeGallery";
import IKM from "../../components/IKM";
import InstagramFeed from "../../components/InstagramFeed";

function Home() {
  return (
    <div className="home-container">
      <Hero />
      <Berita />
      <Pengumuman />
      <IKM />
      <section id="kalender-kegiatan">
        <KalenderKegiatan />
      </section>
      <HomeGallery />
      <InstagramFeed />
    </div>
  );
}

export default Home;