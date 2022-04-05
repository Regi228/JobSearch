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
export async function fetchCompanies(filterKey, filterValue, count) {
  const { data } = await API.post(ROUTES.APIcompanies, {
    'filters': [
      {
        'key': filterKey || 'name',
        'value': filterValue || '',
      }
    ],
    'count': count || 5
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

export async function fetchJobs(filterKey, filterValue, count) {
  const { data } = await API.post(ROUTES.APIjobs, {
    'filters': [
      {
        'key': filterKey || 'title',
        'value': filterValue || ''
      }
    ],
    'count': count || 5
  });
  return data.jobs;
}

export async function fetchJobById(id) {
  const { data } = await API.get(ROUTES.APIjobs, {
    params: {
      id
    }
  });
  return data.job;
}

export async function fetchSavedJobs(id) {
  const { data } = await API.get(ROUTES.APIsavedJobs, {
    params: {
      candidate: id
    }
  });
  return data.jobs;
}