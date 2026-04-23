import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

// Create axios instance with token
const getAxiosInstance = () => {
  const token = localStorage.getItem("token");
  return axios.create({
    baseURL: API_BASE_URL,
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
};

// Auth APIs
export const register = (data) => axios.post(`${API_BASE_URL}/auth/register`, data);
export const login = (data) => axios.post(`${API_BASE_URL}/auth/login`, data);

// Grievance APIs
export const createGrievance = (data) => getAxiosInstance().post("/grievances", data);
export const getGrievances = () => getAxiosInstance().get("/grievances");
export const getGrievanceById = (id) => getAxiosInstance().get(`/grievances/${id}`);
export const updateGrievance = (id, data) => getAxiosInstance().put(`/grievances/${id}`, data);
export const deleteGrievance = (id) => getAxiosInstance().delete(`/grievances/${id}`);
export const searchGrievance = (title) => getAxiosInstance().get(`/grievances/search?title=${title}`);