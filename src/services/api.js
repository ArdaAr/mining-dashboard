import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.eia.gov/v2/',
});

// Automatically append the API key to every request
api.interceptors.request.use((config) => {
  config.params = config.params || {};
  config.params.api_key = import.meta.env.VITE_EIA_KEY;
  return config;
});

export default api;