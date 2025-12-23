import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { deleteDorm } from "../services/dormService";
import "./DormCard.css";

const DormCard = ({ dorm, onDelete }) => {
  const [selectedImage, setSelectedImage] = useState(dorm.images[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const { isAdmin } = useAuth();

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (window.confirm(`Are you sure you want to delete ${dorm.name}?`)) {
      setIsDeleting(true);
      try {
        await deleteDorm(dorm._id);
        if (onDelete) {
          onDelete(dorm._id);
        }
      } catch (error) {
        console.error("Error deleting dorm:", error);
        alert("Failed to delete dorm. Please try again.");
      } finally {
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="dorm-card">
      <div className="dorm-card-image">
        {selectedImage ? (
          <img src={`http://localhost:5000${selectedImage}`} alt={dorm.name} />
        ) : (
          <div className="dorm-card-placeholder">No Image</div>
        )}
      </div>
      <div className="dorm-card-content">
        <h3 className="dorm-card-title">{dorm.name}</h3>
        <p className="dorm-card-price">
          ${dorm.priceRange.min} - ${dorm.priceRange.max} / month
        </p>
        <div className="dorm-card-amenities">
          {dorm.hasShuttle && <span className="dorm-card-badge">Shuttle</span>}
          {dorm.hasWeeklyCleaning && (
            <span className="dorm-card-badge">Cleaning</span>
          )}
          {dorm.hasLaundry && <span className="dorm-card-badge">Laundry</span>}
        </div>
        <p className="dorm-card-distance">
          <span className="dorm-card-icon">📍</span> {dorm.distanceToCampus}{" "}
          from campus
        </p>
        <div className="dorm-card-actions">
          <Link to={`/dorms/${dorm._id}`} className="dorm-card-button">
            View Details
          </Link>

          {isAdmin && (
            <>
              <Link
                to={`/edit-dorm/${dorm._id}`}
                className="dorm-card-button edit"
              >
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className="dorm-card-button delete"
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DormCard;
