// lib/api.js
import axios from "axios";
import { createClient } from "@/lib/supabase/client";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.joinhype.live",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// 🔐 Request interceptor to attach Supabase access token
api.interceptors.request.use(
  async (config) => {
    try {
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;

      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Error getting Supabase token:", error);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔁 Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // console.error("API Error:", error.response.data.message);

      if (error.response.status === 401 && typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  }
);

// 📦 Helper methods
export const getData = async (url, params = {}) => {
  const res = await api.get(url, { params });
  return res.data;
};

export const postData = async (url, data) => {
  const res = await api.post(url, data);
  return res.data;
};

export const putData = async (url, data) => {
  const res = await api.put(url, data);
  return res.data;
};

export const patchData = async (url, data) => {
  const res = await api.patch(url, data);
  return res.data;
};

export const deleteData = async (url) => {
  const res = await api.delete(url);
  return res.data;
};

export const postFormData = async (url, formData) => {
  const res = await api.post(url, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export default api;
