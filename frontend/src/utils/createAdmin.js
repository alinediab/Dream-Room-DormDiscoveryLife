
import api from '../services/api';

export const createInitialAdmin = async () => {
  try {
    const adminData = {
      email: 'admin@dreamroom.com',
      password: 'admin123',
    };

    const response = await api.post('/users/create-admin', adminData);
    console.log('Admin user created successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating admin user:', error.response?.data || error.message);
    throw error;
  }
};

// Run this in the browser console to create the admin user:
// import { createInitialAdmin } from './utils/createAdmin';
// createInitialAdmin();
