import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

const token = localStorage.getItem("token");
if (token && token !== "undefined" && token !== "null") {
  config.headers.Authorization = `Bearer ${token}`;
}


export default api;
