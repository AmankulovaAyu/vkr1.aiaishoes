import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3001', // Твой порт из main.ts
  headers: {
    'Content-Type': 'application/json',
  },
});
export const getCurrentUser = async () => {
  const response = await api.get('/users/me');
  return response.data;
};