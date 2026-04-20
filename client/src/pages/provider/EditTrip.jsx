import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./AddTrip.css";

const apiUrl = process.env.REACT_APP_API_URL;

const EditTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await axios.get(`${apiUrl}trips/${id}`);
        setTrip(res.data.data);
      } catch (err) {
        setError("Failed to load trip details.");
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrip((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Extract only allowed fields to send to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !trip.source ||
      !trip.destination ||
      !trip.departureTime ||
      !trip.arrivalTime ||
      !trip.totalSeats ||
      !trip.basePrice
    ) {
      setError("⚠️ Please fill all required fields");
      return;
    }

    setUpdating(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        source: trip.source,
        destination: trip.destination,
        mode: trip.mode,
        departureTime: trip.departureTime,
        arrivalTime: trip.arrivalTime,
        totalSeats: Number(trip.totalSeats),
        basePrice: Number(trip.basePrice),
      };

      await axios.put(`${apiUrl}trips/${id}`, payload);
      setSuccess("✅ Trip updated successfully!");
      setTimeout(() => navigate("/home/provider"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "❌ Failed to update trip.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="addtrip-page">
        <div className="addtrip-card">
          <h2 className="addtrip-title">✏️ Edit Trip</h2>
          <p className="addtrip-alert">Loading trip details...</p>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="addtrip-page">
        <div className="addtrip-card">
          <h2 className="addtrip-title">✏️ Edit Trip</h2>
          <p className="addtrip-alert addtrip-alert-error">{error || "No trip found."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="addtrip-page">
      <div className="addtrip-bg-shape addtrip-bg-shape-a" aria-hidden="true"></div>
      <div className="addtrip-bg-shape addtrip-bg-shape-b" aria-hidden="true"></div>

      <div className="addtrip-card">
        <h2 className="addtrip-title">✏️ Edit Trip</h2>

        {error && <p className="addtrip-alert addtrip-alert-error">{error}</p>}
        {success && <p className="addtrip-alert addtrip-alert-success">{success}</p>}

        <form onSubmit={handleSubmit} className="addtrip-form-grid">
          <div className="addtrip-field">
            <label className="addtrip-label">Source</label>
            <input
              type="text"
              name="source"
              value={trip.source || ""}
              onChange={handleChange}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Destination</label>
            <input
              type="text"
              name="destination"
              value={trip.destination || ""}
              onChange={handleChange}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Mode</label>
            <select
              name="mode"
              value={trip.mode || ""}
              onChange={handleChange}
              className="addtrip-input"
            >
              <option value="">Select Mode</option>
              <option value="bus">🚌 Bus</option>
              <option value="train">🚆 Train</option>
              <option value="flight">✈️ Flight</option>
            </select>
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Departure Time</label>
            <input
              type="time"
              name="departureTime"
              value={trip.departureTime || ""}
              onChange={handleChange}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Arrival Time</label>
            <input
              type="time"
              name="arrivalTime"
              value={trip.arrivalTime || ""}
              onChange={handleChange}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Total Seats</label>
            <input
              type="number"
              name="totalSeats"
              value={trip.totalSeats || ""}
              onChange={handleChange}
              min="1"
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Base Price (₹)</label>
            <input
              type="number"
              name="basePrice"
              value={trip.basePrice || ""}
              onChange={handleChange}
              min="0"
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-button-row">
            <button
              type="submit"
              disabled={updating}
              className="addtrip-btn addtrip-btn-primary"
            >
              {updating ? "Updating..." : "Update Trip ✨"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/home/provider")}
              className="addtrip-btn addtrip-btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTrip;
