import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "http://localhost:4000" : "https://hoop-heart-api.onrender.com");

const attachAuth = (config) => {
  const token = typeof window !== "undefined"
    ? window.sessionStorage.getItem("hh_access_token")
    : null;
  config.headers = config.headers || {};
  if (token) config.headers.Authorization = `Bearer ${token}`;
  else delete config.headers.Authorization;
  return config;
};

axios.interceptors.request.use(attachAuth);
export const API = axios.create({ baseURL: API_BASE_URL, timeout: 15000 });
API.interceptors.request.use(attachAuth);
