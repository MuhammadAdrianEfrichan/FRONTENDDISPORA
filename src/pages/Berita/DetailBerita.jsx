import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./DetailBerita.css";

export default function DetailBerita() {

  const { slug } = useParams();

  const [berita, setBerita] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchDetail = async () => {
      try {

        const res = await axios.get(
          `http://localhost:2000/api/berita/detail/${slug}`
        );

        setBerita(res.data.data || res.data);

      } catch (error) {
        console.error("Gagal mengambil detail berita", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();

  }, [slug]);

  if (loading) {
    return <div className="detail-loading">Loading...</div>;
  }

  if (!berita) {
    return <div className="detail-loading">Berita tidak ditemukan</div>;
  }

  return (
    <div className="detail-page">

      <div className="detail-container">

        <h1 className="detail-title">
          {berita.judul}
        </h1>

        <div className="detail-meta">
          <span>DISPORA Sumbar</span>
          <span>•</span>
          <span>{berita.tanggal}</span>
        </div>

        {berita.gambar && (
          <img
            className="detail-image"
            src={`http://localhost:2000/${berita.gambar}`}
            alt={berita.judul}
          />
        )}

        <div
          className="detail-content"
          dangerouslySetInnerHTML={{
            __html: berita.konten || berita.isi
          }}
        />

      </div>

    </div>
  );
}