import axios from "axios";
import { getDateRangeFromStorage } from "@/lib/utils";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("@Locavibe:token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.method === "get" && config.params) {
    const hasGte =
      config.params.gte ||
      config.url?.includes("/gte/") ||
      config.url?.includes(`/${encodeURIComponent("gte")}/`);
    const hasLte =
      config.params.lte ||
      config.url?.includes("/lte/") ||
      config.url?.includes(`/${encodeURIComponent("lte")}/`);

    if (!hasGte || !hasLte) {
      const dateRange = getDateRangeFromStorage();
      if (dateRange) {
        if (!hasGte) config.params.gte = dateRange.gte;
        if (!hasLte) config.params.lte = dateRange.lte;
      }
    }
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
