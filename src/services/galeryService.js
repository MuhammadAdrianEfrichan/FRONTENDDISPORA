const API_URL = "http://localhost:2000/api/galery-foto/2612";

export const getGaleriFoto = async () => {
  try {

    const response = await fetch(API_URL);
    const data = await response.json();

    return data.data;

  } catch (error) {

    console.error("Error fetch galeri:", error);
    return [];

  }
};