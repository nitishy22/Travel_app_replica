import React, { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./AddTrip.css";

const apiUrl = process.env.REACT_APP_API_URL;

const AddTrip = () => {
  const provider = useSelector((state) => state.user);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    mode: "bus",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    totalSeats: "",
    basePrice: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFormData({
      mode: "bus",
      source: "",
      destination: "",
      departureTime: "",
      arrivalTime: "",
      totalSeats: "",
      basePrice: "",
    });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.source ||
      !formData.destination ||
      !formData.departureTime ||
      !formData.arrivalTime ||
      !formData.totalSeats ||
      !formData.basePrice
    ) {
      setError("⚠️ Please fill all required fields");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(`${apiUrl}trips/add`, {
        ...formData,
        providerId: provider._id,
      });

      setSuccess("✅ Trip added successfully!");
      setTimeout(() => navigate("/home/provider"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "❌ Failed to add trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="addtrip-page">
      <div className="addtrip-bg-shape addtrip-bg-shape-a" aria-hidden="true"></div>
      <div className="addtrip-bg-shape addtrip-bg-shape-b" aria-hidden="true"></div>

      <div className="addtrip-card">
        <h2 className="addtrip-title">➕ Add New Trip</h2>

        {error && <p className="addtrip-alert addtrip-alert-error">{error}</p>}
        {success && <p className="addtrip-alert addtrip-alert-success">{success}</p>}

        <form onSubmit={handleSubmit} className="addtrip-form-grid">
          <div className="addtrip-field">
            <label className="addtrip-label">Mode</label>
            <select
              name="mode"
              value={formData.mode}
              onChange={handleChange}
              className="addtrip-input"
            >
              <option value="bus">🚌 Bus</option>
              <option value="train">🚆 Train</option>
              <option value="flight">✈️ Flight</option>
            </select>
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Source</label>
            <input
              name="source"
              value={formData.source}
              onChange={handleChange}
              placeholder="e.g. Kanpur"
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Destination</label>
            <input
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g. Delhi"
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Departure Time</label>
            <input
              type="time"
              name="departureTime"
              value={formData.departureTime}
              onChange={handleChange}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Arrival Time</label>
            <input
              type="time"
              name="arrivalTime"
              value={formData.arrivalTime}
              onChange={handleChange}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Total Seats</label>
            <input
              type="number"
              name="totalSeats"
              value={formData.totalSeats}
              onChange={handleChange}
              min={1}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-field">
            <label className="addtrip-label">Base Price (₹)</label>
            <input
              type="number"
              name="basePrice"
              value={formData.basePrice}
              onChange={handleChange}
              min={0}
              className="addtrip-input"
            />
          </div>

          <div className="addtrip-button-row">
            <button
              type="submit"
              disabled={loading}
              className="addtrip-btn addtrip-btn-primary"
            >
              {loading ? "Adding..." : "Add Trip 🚀"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="addtrip-btn addtrip-btn-secondary"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTrip;
