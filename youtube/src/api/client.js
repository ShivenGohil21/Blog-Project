// // src/api/client.js
// import axios from "axios";

// // Base URL from environment or fallback
// const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// // ✅ Reusable fetch wrapper (for blogs, which use FormData sometimes)
// async function fetchJson(path, options = {}) {
//   const url = `${API_BASE_URL}${path}`;
//   const isFormData = options && options.body instanceof FormData;
//   const headers = {
//     ...(options.headers || {}),
//   };
//   if (!isFormData) {
//     headers["Content-Type"] = "application/json";
//   }
//   const response = await fetch(url, {
//     ...options,
//     headers,
//   });

//   const contentType = response.headers.get("content-type") || "";
//   const isJson = contentType.includes("application/json");
//   const data = isJson ? await response.json() : null;

//   if (!response.ok) {
//     const message =
//       (data && (data.message || data.error)) ||
//       `Request failed with status ${response.status}`;
//     throw new Error(message);
//   }
//   return data;
// }

// // ✅ Axios instance (for auth APIs)
// const API = axios.create({
//   baseURL: API_BASE_URL,
// });

// // --- BLOG APIs (using fetchJson) ---
// export function getBlogs() {
//   return fetchJson("/blogs");
// }

// export function getBlogById(id) {
//   return fetchJson(`/blogs/${id}`);
// }

// export function createBlog({ title, content, category, tags, imageFile }) {
//   const formData = new FormData();
//   if (title) formData.append("title", title);
//   if (content) formData.append("content", content);
//   if (category) formData.append("category", category);
//   if (Array.isArray(tags)) {
//     tags.forEach((t) => formData.append("tags", t));
//   } else if (typeof tags === "string") {
//     formData.append("tags", tags);
//   }
//   if (imageFile) formData.append("image", imageFile);
//   return fetchJson("/blogs", { method: "POST", body: formData });
// }

// export function updateBlog(id, { title, content, category, tags, imageFile }) {
//   const formData = new FormData();
//   if (title) formData.append("title", title);
//   if (content) formData.append("content", content);
//   if (category) formData.append("category", category);
//   if (Array.isArray(tags)) {
//     tags.forEach((t) => formData.append("tags", t));
//   } else if (typeof tags === "string") {
//     formData.append("tags", tags);
//   }
//   if (imageFile) formData.append("image", imageFile);
//   return fetchJson(`/blogs/${id}`, { method: "PUT", body: formData });
// }

// export function deleteBlog(id) {
//   return fetchJson(`/blogs/${id}`, { method: "DELETE" });
// }

// // --- AUTH APIs (using axios) ---
// export async function registerUser({ name, email, password }) {
//   const res = await API.post("/users/signup", { name, email, password });
//   return res.data;
// }

// export async function loginUser({ email, password }) {
//   const res = await API.post("/users/login", { email, password });
//   return res.data;
// }

// export async function getProfile(token) {
//   const res = await API.get("/users/me", {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });
//   return res.data;
// }

// export { API_BASE_URL };


// src/api/client.js
import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

// Attach token automatically if exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- AUTH APIs ---
export const registerUser = async ({ name, email, password }) => {
  const { data } = await API.post("/users/signup", { name, email, password });
  return data;
};

export const loginUser = async ({ name, password }) => {
  const { data } = await API.post("/users/login", { name, password });
  return data;
};

export const getProfile = async () => {
  const { data } = await API.get("/users/me");
  return data;
};

export const updateProfile = async ({ name, aboutText, aboutImageFile }) => {
  const formData = new FormData();
  if (name) formData.append("name", name);
  if (aboutText) formData.append("aboutText", aboutText);
  if (aboutImageFile) formData.append("aboutImage", aboutImageFile);
  const { data } = await API.put("/users/me", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

// --- BLOG APIs (example, you can expand later) ---
export const getBlogs = async () => {
  const { data } = await API.get("/blogs");
  return data;
};

export const getBlogById = async (id) => {
  const { data } = await API.get(`/blogs/${id}`);
  return data;
};

export const createBlog = async (formData) => {
  const { data } = await API.post("/blogs", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const updateBlog = async (id, formData) => {
  const { data } = await API.put(`/blogs/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deleteBlog = async (id) => {
  const { data } = await API.delete(`/blogs/${id}`);
  return data;
};

// --- LIKE ---
export const toggleLikeBlog = async (id) => {
  const { data } = await API.post(`/blogs/${id}/like`);
  return data; // {likes, likesCount, liked}
};