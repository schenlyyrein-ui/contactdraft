// src/api/contact.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // same base domain as your backend
});

export const sendContactMessage = (payload) => {
  return api.post("/contact", payload);
};
