import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "./Bookings.css";

const Api = process.env.REACT_APP_API_URL;

const Bookings = () => {
  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const user = useSelector((state) => state.user || {});

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await axios.post(`${Api}bookings/my`, {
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
    <div className="bookings-modern-wrap">
      <h2 className="bookings-modern-title">📘 My Bookings</h2>

      <div className="bookings-filter-row">
        {["all", "bus", "train", "flight"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`bookings-filter-btn ${filter === f ? "bookings-filter-btn-active" : ""}`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bookings-state-text">⏳ Loading bookings...</div>
      ) : filteredListings.length === 0 ? (
        <div className="bookings-state-text">No bookings found 🚫</div>
      ) : (
        <div className="bookings-card-grid">
          {filteredListings.map((l) => (
            <div key={l._id} className="bookings-card">
              <h3 className="bookings-route">
                {l.tripId?.source} → {l.tripId?.destination}
              </h3>

              <p className="bookings-meta">
                {l.tripId?.mode} • {l.tripId?.providerId?.companyName}
              </p>

              <p className="bookings-text">
                🕒 {l.tripId?.departureTime} → {l.tripId?.arrivalTime}
              </p>

              <p className="bookings-text">
                📅 {new Date(l.travelDate).toLocaleDateString()}
              </p>

              {l.rescheduledDate && (
                <p className="bookings-rescheduled">
                  🔁 Rescheduled: {new Date(l.rescheduledDate).toLocaleDateString()}
                </p>
              )}

              <p className="bookings-text">💺 {l.seatNumbers?.join(", ")}</p>

              <div className="bookings-passengers">
                👤 Passengers:
                {l.passengerDetails?.map((p, i) => (
                  <div key={i}>
                    {p.name} ({p.age})
                  </div>
                ))}
              </div>

              <p className="bookings-price">₹ {l.pricePaid}</p>

              {l.penaltyApplied > 0 && (
                <p className="bookings-penalty">Penalty: ₹{l.penaltyApplied}</p>
              )}

              <span
                className={`bookings-status-badge ${
                  l.bookingStatus === "active"
                    ? "bookings-status-active"
                    : "bookings-status-inactive"
                }`}
              >
                {l.bookingStatus}
              </span>

              {l.bookingStatus === "active" && (
                <div className="bookings-actions">
                  <button
                    onClick={() => handleReschedule(l._id)}
                    className="bookings-btn bookings-btn-reschedule"
                  >
                    Reschedule
                  </button>

                  <button
                    onClick={() => handleCancel(l._id)}
                    className="bookings-btn bookings-btn-cancel"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;
