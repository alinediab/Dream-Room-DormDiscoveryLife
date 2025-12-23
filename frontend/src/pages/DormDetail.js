import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDormById } from "../services/dormService";
import BookingForm from "../components/BookingForm";
import "./DormDetail.css";

const DormDetail = () => {
  const { id } = useParams();
  const [dorm, setDorm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchDorm = async () => {
      try {
        const data = await getDormById(id);
        setDorm(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load dorm details");
      } finally {
        setLoading(false);
      }
    };

    fetchDorm();
  }, [id]);

  const handleImageClick = (index) => {
    setActiveImage(index);
  };

  if (loading) {
    return (
      <div className="dorm-detail-loading">
        <div className="container">
          <p>Loading dorm details...</p>
        </div>
      </div>
    );
  }

  if (error || !dorm) {
    return (
      <div className="dorm-detail-error">
        <div className="container">
          <p>{error || "Dorm not found"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dorm-detail">
      <div className="container">
        <div className="dorm-detail-header">
          <h1>{dorm.name}</h1>
          <p className="dorm-distance">
            <span className="dorm-icon">📍</span> {dorm.distanceToCampus} from
            LAU Byblos
          </p>
        </div>

        <div className="dorm-detail-content">
          <div className="dorm-gallery">
            <div className="dorm-main-image">
              {dorm.images && dorm.images.length > 0 ? (
                <img
                  src={`http://localhost:5000${dorm.images[activeImage]}`}
                  alt={dorm.name}
                />
              ) : (
                <div className="dorm-placeholder">No Image Available</div>
              )}
            </div>

            {dorm.images && dorm.images.length > 1 && (
              <div className="dorm-thumbnails">
                {dorm.images.map((image, index) => (
                  <div
                    key={index}
                    className={`dorm-thumbnail ${
                      activeImage === index ? "active" : ""
                    }`}
                    onClick={() => handleImageClick(index)}
                  >
                    <img
                      src={`http://localhost:5000${image}`}
                      alt={`${dorm.name} - ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dorm-info">
            <div className="dorm-section">
              <h2>Description</h2>
              <p>{dorm.description}</p>
            </div>

            <div className="dorm-section">
              <h2>Price Range</h2>
              <p className="dorm-price">
                ${dorm.priceRange.min} - ${dorm.priceRange.max} / month
              </p>
            </div>

            <div className="dorm-section">
              <h2>Amenities</h2>
              <ul className="dorm-amenities">
                <li className={dorm.hasShuttle ? "available" : "not-available"}>
                  <span className="amenity-icon">
                    {dorm.hasShuttle ? "✓" : "✕"}
                  </span>
                  <span>Shuttle to Campus</span>
                </li>
                <li
                  className={
                    dorm.hasWeeklyCleaning ? "available" : "not-available"
                  }
                >
                  <span className="amenity-icon">
                    {dorm.hasWeeklyCleaning ? "✓" : "✕"}
                  </span>
                  <span>Weekly Cleaning</span>
                </li>
                <li className={dorm.hasLaundry ? "available" : "not-available"}>
                  <span className="amenity-icon">
                    {dorm.hasLaundry ? "✓" : "✕"}
                  </span>
                  <span>Laundry Facilities</span>
                </li>
              </ul>
            </div>

            <div className="dorm-section">
              <h2>Contact Information</h2>
              <div className="dorm-contact">
                <p>
                  <span>Contact Person:</span> {dorm.contactName}
                </p>
                <p>
                  <span>Email:</span>{" "}
                  <a href={`mailto:${dorm.contactEmail}`}>
                    {dorm.contactEmail}
                  </a>
                </p>
                <p>
                  <span>Phone:</span>{" "}
                  <a href={`tel:${dorm.contactPhone}`}>{dorm.contactPhone}</a>
                </p>
              </div>
            </div>

            <BookingForm dorm={dorm} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DormDetail;
