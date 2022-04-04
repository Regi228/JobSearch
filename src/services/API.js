import axios from 'axios';
import * as ROUTES from '../routes';

// TODO: Fill in API details
const API = axios.create({
  baseURL: 'http://54.159.73.211:5000'
});

// Adds Bearer token to every request when it exists (i.e. user is logged in)
API.interceptors.request.use(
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

export default API;

/* FETCH FUNCTIONS */
export async function fetchCompanies() {
  const { data } = await API.post(ROUTES.APIcompanies, {
    'filters': [
      {
        'key': 'name',
        'value': ''
      }
    ],
    'count': 5
  });
  return data.companies;
}

export async function fetchCompanyById(id) {
  const { data } = await API.get(ROUTES.APIcompanies, {
    params: {
      id
    }
  });
  return data.company;
}

export async function fetchJobs() {
  const { data } = await API.post(ROUTES.APIjobs, {
    'filters': [
      {
        'key': 'title',
        'value': ''
      }
    ],
    'count': 5
  });
  return data.jobs;
}

export async function fetchSavedJobs(id) {
  const { data } = await API.get(ROUTES.APIsavedJobs, {
    params: {
      candidate: id
    }
  });
  return data.jobs;
}