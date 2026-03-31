import axios from 'axios';

const API_URL = '/api';

export const registerUser = async (userData) => {
  const response = await axios.post(`${API_URL}/users/register`, userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await axios.post(`${API_URL}/users/login`, credentials);
  return response.data;
};

export const getAllBooks = async () => {
  const response = await axios.get(`${API_URL}/books`);
  return response.data;
};

export const getBookById = async (id) => {
  const response = await axios.get(`${API_URL}/books/${id}`);
  return response.data;
};

export const addBook = async (bookData) => {
  const response = await axios.post(`${API_URL}/books/add`, bookData);
  return response.data;
};

export const addBookReview = async (reviewData) => {
  const response = await axios.post(`${API_URL}/reviews/add`, reviewData);
  return response.data;
};

export const toggleFavorite = async (favoriteData) => {
  const response = await axios.post(`${API_URL}/favorites/toggle`, favoriteData);
  return response.data;
};

export const checkIsFavorite = async (userId, bookId) => {
  const response = await axios.get(`${API_URL}/favorites/check?userId=${userId}&bookId=${bookId}`);
  return response.data;
};

export const getUserFavorites = async (userId) => {
  const response = await axios.get(`${API_URL}/favorites/user/${userId}`);
  return response.data;
};
