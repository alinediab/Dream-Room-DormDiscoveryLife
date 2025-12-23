import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getDormById, updateDorm } from '../services/dormService';
import './AddDorm.css';

const EditDorm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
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
  const [currentImages, setCurrentImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDorm = async () => {
      try {
        const dorm = await getDormById(id);
        setFormData({
          name: dorm.name,
          description: dorm.description,
          priceRange: {
            min: dorm.priceRange.min.toString(),
            max: dorm.priceRange.max.toString(),
          },
          hasShuttle: dorm.hasShuttle,
          hasWeeklyCleaning: dorm.hasWeeklyCleaning,
          hasLaundry: dorm.hasLaundry,
          distanceToCampus: dorm.distanceToCampus,
          contactName: dorm.contactName,
          contactEmail: dorm.contactEmail,
          contactPhone: dorm.contactPhone,
        });
        setCurrentImages(dorm.images || []);
      } catch (err) {
        console.error('Error fetching dorm:', err);
        setError('Failed to load dorm. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDorm();
  }, [id]);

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

  const removeCurrentImage = (indexToRemove) => {
    setCurrentImages(
      currentImages.filter((_, index) => index !== indexToRemove),
    );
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
        images: currentImages,
      };

      if (images.length > 0) {
        const formDataToSend = new FormData();

        formDataToSend.append('dormData', JSON.stringify(jsonData));

        images.forEach((image) => {
          formDataToSend.append('images', image);
        });

        await updateDorm(id, formDataToSend);
      } else {
        await updateDorm(id, jsonData);
      }

      alert('Dorm was successfully updated.');
      navigate(`/dorms/${id}`);
    } catch (err) {
      console.error('Error updating dorm:', err);
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to update dorm. Please try again.';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className='add-dorm'>
        <div className='container'>
          <h1>Loading dorm information...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className='add-dorm'>
      <div className='container'>
        <h1>Edit Dorm</h1>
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
              <label>
                <input
                  type='checkbox'
                  name='hasShuttle'
                  checked={formData.hasShuttle}
                  onChange={handleInputChange}
                />
                Shuttle Service
              </label>
              <label>
                <input
                  type='checkbox'
                  name='hasWeeklyCleaning'
                  checked={formData.hasWeeklyCleaning}
                  onChange={handleInputChange}
                />
                Weekly Cleaning
              </label>
              <label>
                <input
                  type='checkbox'
                  name='hasLaundry'
                  checked={formData.hasLaundry}
                  onChange={handleInputChange}
                />
                Laundry Facilities
              </label>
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

          {currentImages.length > 0 && (
            <div className='form-group'>
              <label>Current Images</label>
              <div className='current-images'>
                {currentImages.map((img, index) => (
                  <div key={index} className='current-image'>
                    <img
                      src={`http://localhost:5000${img}`}
                      alt={`Dorm ${index + 1}`}
                    />
                    <button
                      type='button'
                      className='delete-image-btn'
                      onClick={() => removeCurrentImage(index)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className='form-group'>
            <label>Upload New Images (optional)</label>
            <input
              type='file'
              multiple
              accept='image/*'
              onChange={handleImageChange}
            />
          </div>

          <button
            type='submit'
            className='submit-button'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving Changes...' : 'Update Dorm'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditDorm;
