
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllDorms } from '../services/dormService';
import { useAuth } from '../context/AuthContext';
import DormCard from '../components/DormCard';
import './DormListing.css';

const DormListing = () => {
  const [dorms, setDorms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAdmin } = useAuth();
  const [filters, setFilters] = useState({
    hasShuttle: false,
    hasWeeklyCleaning: false,
    hasLaundry: false,
    priceMin: '',
    priceMax: '',
  });

  useEffect(() => {
    const fetchDorms = async () => {
      try {
        const data = await getAllDorms();
        setDorms(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load dorms');
      } finally {
        setLoading(false);
      }
    };
    fetchDorms();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters({
      ...filters,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleDormDelete = (dormId) => {
    setDorms(dorms.filter(dorm => dorm._id !== dormId));
  };

  const filteredDorms = dorms.filter((dorm) => {
    if (filters.hasShuttle && !dorm.hasShuttle) return false;
    if (filters.hasWeeklyCleaning && !dorm.hasWeeklyCleaning) return false;
    if (filters.hasLaundry && !dorm.hasLaundry) return false;
    if (filters.priceMin !== '' && dorm.priceRange.min < parseInt(filters.priceMin)) return false;
    if (filters.priceMax !== '' && dorm.priceRange.max > parseInt(filters.priceMax)) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="dorm-listing-loading">
        <div className="container">
          <p>Loading dorms...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dorm-listing-error">
        <div className="container">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dorm-listing">
      <div className="container">
        <div className="dorm-listing-header">
          <div className="header-content">
            <h1>Dorms Near Campus</h1>
            <p>Find your perfect home away from home</p>
          </div>
          {isAdmin && (
            <Link to="/add-dorm" className="add-dorm-button">
              Add New Dorm
            </Link>
          )}
        </div>
        <div className="dorm-filters">
          <h2>Filter Dorms</h2>
          <div className="filter-form">
            <div className="filter-group">
              <h3>Amenities</h3>
              <div className="filter-checkboxes">
                <div className="checkbox-align">
                  <input
                    type="checkbox"
                    name="hasShuttle"
                    id="filterHasShuttle"
                    checked={filters.hasShuttle}
                    onChange={handleFilterChange}
                  />
                  <label htmlFor="filterHasShuttle"><span>Shuttle Service</span></label>
                </div>
                <div className="checkbox-align">
                  <input
                    type="checkbox"
                    name="hasWeeklyCleaning"
                    id="filterHasWeeklyCleaning"
                    checked={filters.hasWeeklyCleaning}
                    onChange={handleFilterChange}
                  />
                  <label htmlFor="filterHasWeeklyCleaning"><span>Weekly Cleaning</span></label>
                </div>
                <div className="checkbox-align">
                  <input
                    type="checkbox"
                    name="hasLaundry"
                    id="filterHasLaundry"
                    checked={filters.hasLaundry}
                    onChange={handleFilterChange}
                  />
                  <label htmlFor="filterHasLaundry"><span>Laundry Facilities</span></label>
                </div>
              </div>
            </div>
            <div className="filter-group">
              <h3>Price Range</h3>
              <div className="filter-price">
                <div className="price-input">
                  <label>Min ($)</label>
                  <input
                    type="number"
                    name="priceMin"
                    value={filters.priceMin}
                    onChange={handleFilterChange}
                    placeholder="Min"
                  />
                </div>
                <div className="price-input">
                  <label>Max ($)</label>
                  <input
                    type="number"
                    name="priceMax"
                    value={filters.priceMax}
                    onChange={handleFilterChange}
                    placeholder="Max"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {filteredDorms.length === 0 ? (
          <div className="no-dorms">
            <p>No dorms match your criteria. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="dorm-grid">
            {filteredDorms.map((dorm) => (
              <DormCard 
                key={dorm._id} 
                dorm={dorm} 
                onDelete={handleDormDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DormListing;
