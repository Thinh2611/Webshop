import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com', // demo; đổi sang API của bạn
  timeout: 10000
});

export default api;
