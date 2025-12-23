
import api from './api';

export const getUniversityInfo = async () => {
  const response = await api.get('/university');
  return response.data;
};

export const createUniversityInfo = async (universityData) => {
  const response = await api.post('/university', universityData);
  return response.data;
};

export const updateUniversityInfo = async (universityData) => {
  const response = await api.put('/university', universityData);
  return response.data;
};
