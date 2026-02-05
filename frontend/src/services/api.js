import axios from 'axios';

const API_BASE_URL = 'http://192.168.136.83:3001/api';

export const railwayAPI = {
  // Barcha railway linelarni olish
  getAllLines: async () => {
    const response = await axios.get(`${API_BASE_URL}/railway-lines`);
    return response.data;
  },

  // Bounds bo'yicha olish
  getLinesInBounds: async (bounds) => {
    const { minLat, minLng, maxLat, maxLng } = bounds;
    const response = await axios.get(
      `${API_BASE_URL}/railway-lines?bounds=${minLat},${minLng},${maxLat},${maxLng}`
    );
    return response.data;
  },

  // Yangi line yaratish
  createLine: async (lineData) => {
    const response = await axios.post(`${API_BASE_URL}/railway-lines`, lineData);
    return response.data;
  },

  // Line yangilash
  updateLine: async (id, lineData) => {
    const response = await axios.put(`${API_BASE_URL}/railway-lines/${id}`, lineData);
    return response.data;
  },

  // Line o'chirish
  deleteLine: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/railway-lines/${id}`);
    return response.data;
  },

  // Bitta line olish
  getLine: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/railway-lines/${id}`);
    return response.data;
  }
};
