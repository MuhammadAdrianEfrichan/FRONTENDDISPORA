import axios from "axios";

const BASE_URL = "http://localhost:2000/api";

export const getBerita = async () => {
  const res = await axios.get(`${BASE_URL}/berita/2612`);
  return res.data;
};

export const getBeritaUtama = async () => {
  const res = await axios.get(`${BASE_URL}/berita-utama/2612`);
  return res.data;
};