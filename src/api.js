import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const registerUser      = (data) => API.post("/register/", data);
export const loginUser         = (data) => API.post("/login/", data);
export const submitSymptoms    = (data) => API.post("/symptoms/", data);
export const getRecommendations= ()     => API.get("/recommendations/");
export const bookAppointment   = (data) => API.post("/appointments/", data);
