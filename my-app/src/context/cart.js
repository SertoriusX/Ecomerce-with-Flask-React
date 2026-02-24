import axios from "axios";
const BaseUrl = 'http://127.0.0.1:5000'

const getToken = () => localStorage.getItem("token");

const authHeader = () => {
  const token = getToken();
  if (!token) throw new Error("No auth token found");
  return { Authorization: `Bearer ${token}` };
};

export const getCart = () => {
  return axios.get(`${BaseUrl}/addToCart`, { headers: authHeader() });
};

export const addToCart = (productId) => {
  return axios.post(`${BaseUrl}/addToCart/${productId}`, {}, { headers: authHeader() });
};

export const updateQuantity = (productId, quantity) => {
  return axios.put(`${BaseUrl}/addToCart/${productId}`, { quantity }, { headers: authHeader() });
};

export const deleteFromCart = (productId) => {
  return axios.delete(`${BaseUrl}/addToCart/${productId}`, { headers: authHeader() });
};
