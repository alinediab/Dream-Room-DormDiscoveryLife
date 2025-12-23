
import api from './api';

// Accept an object, so we can pass email, password, isAdmin, adminKey, etc.
export const loginUser = async (email, password) => {
  const response = await api.post('/users/login', { email, password });
  return response.data.userData;
};

export const signupUser = async (signupPayload) => {
  try {
    const response = await api.post('/users/signup', signupPayload);
    return response.data.userData;
  } catch (error) {
    console.error('Signup error:', error);
    throw error;
  }
};

export const logoutUser = async () => {
  await api.post('/users/logout');
};

export const getMe = async () => {
  const response = await api.get('/users/me');
  return response.data;
};

export const updateProfile = async (userData) => {
  const response = await api.put('/users/profile', userData);
  return response.data;
};

export const getUserByUniqueId = async (uniqueId) => {
  const response = await api.get(`/users/uniqueid/${uniqueId}`);
  return response.data;
};

