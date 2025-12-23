
import React from "react";
import "./UniversityCard.css";

const UniversityCard = ({
  name,
  location,
  image,
  available,
  onClick
}) => {
  return (
    <div
      className={`university-card${available ? " available" : " coming-soon"}`}
      onClick={available ? onClick : undefined}
      role={available ? "button" : undefined}
      tabIndex={available ? 0 : -1}
      style={{
        cursor: available ? "pointer" : "default",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderRadius: "8px",
        background: "#fff",
        border: available ? "2px solid #8E9196" : "2px solid #ddd",
        transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
        minHeight: 280,
        display: "flex",
        flexDirection: "column"
      }}
    >
      <div className="university-card-image" style={{
        height: 180,
        width: "100%",
        overflow: "hidden",
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        background: "#f9f7f5"
      }}>
        {image ?
          <img
            src={image}
            alt={name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: available ? "none" : "brightness(0.7) grayscale(60%)",
              transition: "filter 0.25s"
            }}
          /> :
          <div className="university-card-no-image">No Image</div>
        }
      </div>
      <div className="university-card-content">
        <h3 className="university-card-title">{name}</h3>
        <p className="university-card-location">
          <span role="img" aria-label="location" style={{marginRight: 5}}>📍</span>
          {location}
        </p>
        <div className="university-card-badges">
          {available ? (
            <span className="university-card-badge available-badge">Available</span>
          ) : (
            <span className="university-card-badge coming-soon-badge">Coming Soon</span>
          )}
        </div>
      </div>
      {!available && (
        <div className="university-card-overlay">
          <span>Coming Soon</span>
        </div>
      )}
    </div>
  );
};

export default UniversityCard;

