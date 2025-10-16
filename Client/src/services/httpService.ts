import axios, { AxiosInstance  } from 'axios';

const BASE_URL = `http://localhost:3000`;

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


console.log("Base URL:", api.defaults.baseURL);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401){
        console.log("error 401")
    }
    return Promise.reject(error);
  }
);

export default api;
