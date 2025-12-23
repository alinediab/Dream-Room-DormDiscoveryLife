
import api from './api';

// Mock data for development
const mockDorms = [
  {
    _id: '1',
    name: 'Pine Ridge Residence',
    description: 'Modern student housing with great amenities',
    priceRange: { min: 400, max: 600 },
    hasShuttle: true,
    hasWeeklyCleaning: true,
    hasLaundry: true,
    distanceToCampus: '5 minutes walk',
    contactName: 'Sarah Thompson',
    contactEmail: 'pineridge@housing.com',
    contactPhone: '+961 1 234 567',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
    ],
  },
  {
    _id: '2',
    name: 'Maple Court Dorms',
    description: 'Comfortable living spaces in a quiet area',
    priceRange: { min: 350, max: 500 },
    hasShuttle: true,
    hasWeeklyCleaning: false,
    hasLaundry: true,
    distanceToCampus: '10 minutes walk',
    contactName: 'Michael Chen',
    contactEmail: 'maplecourt@housing.com',
    contactPhone: '+961 1 234 568',
    images: [
      'https://images.unsplash.com/photo-1460317442991-0ec209397118',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af',
      'https://images.unsplash.com/photo-1533093818119-c92a6206f03a',
    ],
  },
  {
    _id: '3',
    name: 'Cedar View Apartments',
    description: 'Luxurious student accommodation with mountain views',
    priceRange: { min: 500, max: 750 },
    hasShuttle: true,
    hasWeeklyCleaning: true,
    hasLaundry: true,
    distanceToCampus: '7 minutes walk',
    contactName: 'Lisa Khoury',
    contactEmail: 'cedarview@housing.com',
    contactPhone: '+961 1 234 569',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb',
    ],
  },
  {
    _id: '4',
    name: 'Horizon Heights',
    description: 'Modern apartments with city views',
    priceRange: { min: 450, max: 650 },
    hasShuttle: false,
    hasWeeklyCleaning: true,
    hasLaundry: true,
    distanceToCampus: '15 minutes walk',
    contactName: 'Karim Sabbagh',
    contactEmail: 'horizon@housing.com',
    contactPhone: '+961 1 234 570',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af',
    ],
  },
];

export const getAllDorms = async () => {
  try {
    // Fetch real data from the API instead of using mock data
    const response = await api.get('/dorms');
    return response.data;
  } catch (error) {
    console.error('Error fetching dorms:', error);
    // Fallback to mock data if the API request fails
    console.warn('Falling back to mock data due to API error');
    return mockDorms;
  }
};

export const getDormById = async (id) => {
  try {
    const response = await api.get(`/dorms/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching dorm by ID:', error);
    // Fallback to mock data if the API request fails
    const dorm = mockDorms.find((d) => d._id === id);
    if (!dorm) {
      throw new Error('Dorm not found');
    }
    return dorm;
  }
};

export const createDorm = async (dormData) => {
  try {
    // If we're sending FormData object, send it directly
    if (dormData instanceof FormData) {
      const response = await api.post('/dorms', dormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    }

    // If we're sending a plain object, convert it to JSON
    else {
      const response = await api.post('/dorms', dormData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    }
  } catch (error) {
    console.error('Error in createDorm service:', error);
    throw error;
  }
};

export const updateDorm = async (id, dormData) => {
  try {
    // If we're sending FormData object, send it directly
    if (dormData instanceof FormData) {
      const response = await api.put(`/dorms/${id}`, dormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    }
    // If we're sending a plain object, convert it to JSON
    else {
      const response = await api.put(`/dorms/${id}`, dormData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    }
  } catch (error) {
    console.error('Error in updateDorm service:', error);
    throw error;
  }
};

export const deleteDorm = async (id) => {
  try {
    const response = await api.delete(`/dorms/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error in deleteDorm service:', error);
    throw error;
  }
};

export const bookDorm = async (bookingData) => {
  const response = await api.post('/dorms/book', bookingData);
  return response.data;
};
