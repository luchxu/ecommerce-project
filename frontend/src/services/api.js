// frontend/src/services/api.js
import axios from 'axios';
import { getToken } from '../utils/auth'; // 引入获取 token 的工具函数

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// 请求拦截器：自动添加 token 到请求头
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器：处理 token 过期等通用错误
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token 过期，可以在这里触发登出逻辑
      localStorage.removeItem('token');
      window.location.href = '/login'; // 或者使用 React Router 的 navigate
    }
    return Promise.reject(error);
  }
);

export default apiClient;