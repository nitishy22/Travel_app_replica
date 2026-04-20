import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Trips.css";

const Api = process.env.REACT_APP_API_URL;

const Trips = ({ data = [], selectedDate }) => {
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);

  useEffect(() => {
    setListings(Array.isArray(data) ? data : []);
  }, [data]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${Api}trips/${id}`);
      setListings((prev) => prev.filter((trip) => trip._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting trip");
    }
  };

  const travelDate =
    selectedDate || new Date().toISOString().split("T")[0];

  return (
    <div className="provider-trips-wrap">
      <h2 className="provider-trips-title">🚍 Your Trips</h2>

      {listings.length === 0 ? (
        <div className="provider-trips-empty">No trips available 🚫</div>
      ) : (
        <div className="provider-trips-grid">
          {listings.map((l) => {
            const price = l.basePrice * (l.dynamicPricing?.multiplier || 1);

            return (
              <div key={l._id} className="provider-trip-card">
                <div className="provider-trip-route">
                  {l.source} → {l.destination}
                </div>

                <div className="provider-trip-mode">
                  Mode: <span>{l.mode}</span>
                </div>

                <div className="provider-trip-time">
                  🕒 {l.departureTime} → {l.arrivalTime}
                </div>

                <div className="provider-trip-seats">
                  💺 {l.availableSeats ?? "-"} / {l.totalSeats} seats
                </div>

                <div className="provider-trip-price">
                  ₹ {price.toFixed(2)}
                </div>

                <div className="provider-trip-actions">
                  <button
                    onClick={() => navigate(`/home/edittrip/${l._id}`)}
                    className="provider-trip-btn provider-trip-btn-edit"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => handleDelete(l._id)}
                    className="provider-trip-btn provider-trip-btn-delete"
                  >
                    🗑️ Delete
                  </button>
                </div>

                <button
                  onClick={() =>
                    navigate(`/home/trip/${l._id}/customers/${travelDate}`)
                  }
                  className="provider-trip-btn provider-trip-btn-details"
                >
                  👥 View Details
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Trips;
