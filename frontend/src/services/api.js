import axios from "axios";

// Create Axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Export API instance
export default API;




/*
Understand the new part:
- localStorage.getItem("token") retrieves the saved login token from the browser.
- API.interceptors.request.use() runs before an API request is sent.
- Authorization sends the token to the backend.
- Bearer is the standard format used by your JWT middleware.

*/