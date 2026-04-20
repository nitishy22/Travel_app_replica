import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "./Upcoming.css";

const Api = process.env.REACT_APP_API_URL;

const Upcoming = () => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const user = useSelector((state) => state.user || {});

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await axios.post(`${Api}bookings/upcoming`, {
          userId: user._id,
        });

        setListings(res.data.bookings || []);
        setFilteredListings(res.data.bookings || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [user._id]);

  useEffect(() => {
    if (filter === "all") {
      setFilteredListings(listings);
    } else {
      setFilteredListings(
        listings.filter((l) => l.tripId?.mode === filter)
      );
    }
  }, [filter, listings]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel booking?")) return;

    try {
      await axios.post(`${Api}bookings/cancelbooking`, { bookingId: id });

      setListings((prev) =>
        prev.map((b) =>
          b._id === id ? { ...b, bookingStatus: "cancelled" } : b
        )
      );
    } catch {
      alert("Failed to cancel");
    }
  };

  const handleReschedule = async (id) => {
    const date = prompt("Enter new date (YYYY-MM-DD)");
    if (!date) return;

    try {
      const res = await axios.post(`${Api}bookings/reschedule`, {
        bookingId: id,
        newDate: new Date(date),
      });

      setListings((prev) =>
        prev.map((b) =>
          b._id === id
            ? {
                ...b,
                rescheduledDate: date,
                penaltyApplied: res.data.bookings.penaltyApplied,
              }
            : b
        )
      );
    } catch {
      alert("Reschedule failed");
    }
  };

  return (
    <div className="upcoming-modern-wrap">
      <h2 className="upcoming-modern-title">Upcoming Journeys</h2>

      <div className="upcoming-filter-row">
        {["all", "bus", "train", "flight"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`upcoming-filter-btn ${filter === f ? "upcoming-filter-btn-active" : ""}`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="upcoming-state-text">Loading upcoming trips...</div>
      ) : filteredListings.length === 0 ? (
        <div className="upcoming-state-text">No upcoming journeys found.</div>
      ) : (
        <div className="upcoming-card-grid">
          {filteredListings.map((l) => (
            <div key={l._id} className="upcoming-card">
              <h3 className="upcoming-route">
                {l.tripId?.source} → {l.tripId?.destination}
              </h3>

              <p className="upcoming-meta">
                {l.tripId?.mode} • {l.tripId?.providerId?.companyName}
              </p>

              <p className="upcoming-text">
                Date: {new Date(l.travelDate).toLocaleDateString()}
              </p>

              {l.rescheduledDate && (
                <p className="upcoming-rescheduled">
                  Rescheduled: {new Date(l.rescheduledDate).toLocaleDateString()}
                </p>
              )}

              <p className="upcoming-text">
                Time: {l.tripId?.departureTime} to {l.tripId?.arrivalTime}
              </p>

              <p className="upcoming-text">Seats: {l.seatNumbers?.join(", ")}</p>

              <p className="upcoming-passengers">
                Passengers: {l.passengerDetails?.length || 0}
              </p>

              <p className="upcoming-price">₹ {l.pricePaid}</p>

              <span
                className={`upcoming-status-badge ${
                  l.bookingStatus === "active"
                    ? "upcoming-status-active"
                    : "upcoming-status-inactive"
                }`}
              >
                {l.bookingStatus}
              </span>

              {l.bookingStatus === "active" && (
                <div className="upcoming-actions">
                  <button
                    onClick={() => handleReschedule(l._id)}
                    className="upcoming-btn upcoming-btn-reschedule"
                  >
                    Reschedule
                  </button>

                  <button
                    onClick={() => handleCancel(l._id)}
                    className="upcoming-btn upcoming-btn-cancel"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {l.penaltyApplied > 0 && (
                <p className="upcoming-penalty">Penalty: ₹{l.penaltyApplied}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Upcoming;
