import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// =======================
// GET REQUESTS
// =======================

export const getProducts = async () => {
  const res = await API.get("/products");
  return res.data;
};

export const getCategories = async () => {
  const res = await API.get("/categories");
  return res.data;
};

export const getOrders = async () => {
  const res = await API.get("/orders");
  return res.data;
};

// =======================
// CREATE REQUESTS
// =======================

export const createCategory = async (data) => {
  const res = await API.post("/categories", data);
  return res.data;
};

export const createProduct = async (data) => {
  const res = await API.post("/products", data);
  return res.data;
};

// 🔥 THIS WAS MISSING (CAUSE OF YOUR ERROR)
export const createOrder = async (data) => {
  const res = await API.post("/orders", data);
  return res.data;
};

// =======================
// UPDATE
// =======================

export const updateOrderStatus = async (id, status) => {
  const res = await API.put(`/orders/${id}`, { status });
  return res.data;
};

// =======================
// DELETE
// =======================

export const deleteProduct = async (id) => {
  const res = await API.delete(`/products/${id}`);
  return res.data;
};