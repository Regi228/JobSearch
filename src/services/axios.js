import axios from 'axios';

// TODO: Fill in API details
const api = axios.create({
  baseURL: 'http://54.159.73.211:5000'
});

api.interceptors.request.use(
  function(config) {
    const token = localStorage.getItem('id_token'); 
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    return config;
  },
  function(error) {
    return Promise.reject(error);
  }
);

export default api;