
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createDorm } from '../services/dormService';
import './AddDorm.css';
import { useToast } from '../hooks/use-toast';

const AddDorm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    priceRange: { min: '', max: '' },
    hasShuttle: false,
    hasWeeklyCleaning: false,
    hasLaundry: false,
    distanceToCampus: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  });
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('priceRange.')) {
      const key = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        priceRange: { ...prev.priceRange, [key]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const jsonData = {
        ...formData,
        priceRange: {
          min: Number(formData.priceRange.min),
          max: Number(formData.priceRange.max),
        },
      };

      if (images.length > 0) {
        const formDataToSend = new FormData();

        formDataToSend.append('dormData', JSON.stringify(jsonData));

        images.forEach((image) => {
          formDataToSend.append('images', image);
        });

        await createDorm(formDataToSend);
      } else {
        await createDorm(jsonData);
      }

      toast({
        title: 'Success!',
        description: 'Dorm was successfully added.',
      });
      navigate('/');
    } catch (err) {
      console.error('Error creating dorm:', err);
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to create dorm. Please try again.';
      setError(errorMessage);
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='add-dorm'>
      <div className='container'>
        <h1>Add New Dorm</h1>
        {error && <div className='error'>{error}</div>}
        <form onSubmit={handleSubmit} className='add-dorm-form'>
          <div className='form-group'>
            <label>Name</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Description</label>
            <textarea
              name='description'
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className='form-row'>
            <div className='form-group'>
              <label>Minimum Price</label>
              <input
                type='number'
                name='priceRange.min'
                value={formData.priceRange.min}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className='form-group'>
              <label>Maximum Price</label>
              <input
                type='number'
                name='priceRange.max'
                value={formData.priceRange.max}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className='form-group'>
            <label>Distance to Campus</label>
            <input
              type='text'
              name='distanceToCampus'
              value={formData.distanceToCampus}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className='amenities-group'>
            <label>Amenities</label>
            <div className='checkbox-group'>
              <div className='checkbox-align'>
                <input
                  type='checkbox'
                  name='hasShuttle'
                  id='hasShuttle'
                  checked={formData.hasShuttle}
                  onChange={handleInputChange}
                />
                <label htmlFor='hasShuttle'>Shuttle Service</label>
              </div>
              <div className='checkbox-align'>
                <input
                  type='checkbox'
                  name='hasWeeklyCleaning'
                  id='hasWeeklyCleaning'
                  checked={formData.hasWeeklyCleaning}
                  onChange={handleInputChange}
                />
                <label htmlFor='hasWeeklyCleaning'>Weekly Cleaning</label>
              </div>
              <div className='checkbox-align'>
                <input
                  type='checkbox'
                  name='hasLaundry'
                  id='hasLaundry'
                  checked={formData.hasLaundry}
                  onChange={handleInputChange}
                />
                <label htmlFor='hasLaundry'>Laundry Facilities</label>
              </div>
            </div>
          </div>

          <div className='form-group'>
            <label>Contact Name</label>
            <input
              type='text'
              name='contactName'
              value={formData.contactName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Contact Email</label>
            <input
              type='email'
              name='contactEmail'
              value={formData.contactEmail}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Contact Phone</label>
            <input
              type='tel'
              name='contactPhone'
              value={formData.contactPhone}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Images</label>
            <input
              type='file'
              multiple
              accept='image/*'
              onChange={handleImageChange}
              required
            />
          </div>

          <button
            type='submit'
            className='submit-button'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Add Dorm'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDorm;
