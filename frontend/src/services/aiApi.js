import axios from 'axios';

const API_URL = '/api/ai';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const analyzeJD = async (jdText) => {
  const response = await axios.post(`${API_URL}/analyze-jd`, { jdText }, getAuthHeaders());
  return response.data;
};

export const generateInterviewQuestions = async (role, difficulty) => {
  const response = await axios.post(`${API_URL}/interview-questions`, { role, difficulty }, getAuthHeaders());
  return response.data;
};
