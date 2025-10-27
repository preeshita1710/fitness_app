import axios from "axios";

// Create a base axios instance for your backend API
const API = axios.create({
  baseURL: "https://fitness-app-backend-yva2.onrender.com", // backend runs on port 5000
});

// Export functions to call your backend endpoints
export const getUsers = () => API.get("/users");
export const getWorkouts = () => API.get("/workouts");
export const getConsultations = () => API.get("/consultations");
export const getPayments = () => API.get("/payments");

export default API;
