import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { bookDorm } from "../services/dormService";
import { getUserByUniqueId } from "../services/authService";
import "./BookingForm.css";

const BookingForm = ({ dorm }) => {
  const { user } = useAuth();
  const [roommateName, setRoommateName] = useState("");
  const [additionalRoommateNames, setAdditionalRoommateNames] = useState([""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validatedRoommates, setValidatedRoommates] = useState([]);

  const handleAddRoommate = () => {
    setAdditionalRoommateNames([...additionalRoommateNames, ""]);
  };

  const handleRemoveRoommate = (index) => {
    const newRoommateNames = [...additionalRoommateNames];
    newRoommateNames.splice(index, 1);
    setAdditionalRoommateNames(newRoommateNames);
  };

  const handleRoommateChange = (value, index) => {
    const newRoommateNames = [...additionalRoommateNames];
    newRoommateNames[index] = value;
    setAdditionalRoommateNames(newRoommateNames);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      let validRoommates = [];
      if (roommateName) {
        validRoommates.push({ name: roommateName });
      }

      for (const name of additionalRoommateNames) {
        if (name) {
          validRoommates.push({ name: name });
        }
      }

      setValidatedRoommates(validRoommates);

      const roommateNames = validRoommates.map((r) => r.name);

      await bookDorm({
        dormId: dorm._id,
        userId: user.id,
        roommateNames,
        userEmail: user.email,
        userName:
          `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email,
      });

      setSuccess("Booking request sent successfully!");
      setRoommateName("");
      setAdditionalRoommateNames([""]);
    } catch (error) {
      setError("Failed to send booking request. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-form">
      <h3 className="booking-form-title">Book this Dorm</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Roommate Name (Optional)</label>
          <input
            type="text"
            value={roommateName}
            onChange={(e) => setRoommateName(e.target.value)}
            placeholder="Enter roommate's name"
          />
        </div>

        {additionalRoommateNames.map((name, index) => (
          <div className="form-group roommate-group" key={index}>
            <label>Additional Roommate {index + 1}</label>
            <div className="roommate-input">
              <input
                type="text"
                value={name}
                onChange={(e) => handleRoommateChange(e.target.value, index)}
                placeholder="Enter roommate's name"
              />
              <button
                type="button"
                className="remove-roommate"
                onClick={() => handleRemoveRoommate(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="add-roommate-btn"
          onClick={handleAddRoommate}
        >
          Add Another Roommate
        </button>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {validatedRoommates.length > 0 && (
          <div className="validated-roommates">
            <h4>Validated Roommates:</h4>
            <ul>
              {validatedRoommates.map((roommate, index) => (
                <li key={index}>{roommate.name}</li>
              ))}
            </ul>
          </div>
        )}

        <button type="submit" className="booking-submit-btn" disabled={loading}>
          {loading ? "Sending..." : "Send Booking Request"}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
