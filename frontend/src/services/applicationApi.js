import axios from 'axios';

const API_URL = '/api/applications';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getApplications = async () => {
  const response = await axios.get(API_URL, getAuthHeaders());
  return response.data;
};

export const createApplication = async (appData) => {
  const response = await axios.post(API_URL, appData, getAuthHeaders());
  return response.data;
};

export const updateApplication = async (id, appData) => {
  const response = await axios.put(`${API_URL}/${id}`, appData, getAuthHeaders());
  return response.data;
};

export const deleteApplication = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
  return response.data;
};
