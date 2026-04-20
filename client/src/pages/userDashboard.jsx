import React, { useEffect, useState, useMemo } from "react";
import "./userDashboard.css";
import Listings from "../components/tripList/Listings";
import axios from "axios";

const apiUrl = process.env.REACT_APP_API_URL;

export default function CustomerDashboard() {
  const [trips, setTrips] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedMode, setSelectedMode] = useState("all");
  const [sortOption, setSortOption] = useState("");
  const [searchSource, setSearchSource] = useState("");
  const [searchDestination, setSearchDestination] = useState("");

  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split("T")[0];
  });

  const fetchTripsByDate = async (date) => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${apiUrl}trips/date/${date}`);
      setTrips(res.data.data.trips || []);
    } catch {
      setError("Failed to load trips");
      setTrips([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTripsByDate(selectedDate);
  }, [selectedDate]);

  const filteredAndSortedTrips = useMemo(() => {
    let filtered = [...trips];

    if (searchSource.trim() !== "") {
      filtered = filtered.filter((t) =>
        t.source?.toLowerCase().includes(searchSource.toLowerCase())
      );
    }

    if (searchDestination.trim() !== "") {
      filtered = filtered.filter((t) =>
        t.destination?.toLowerCase().includes(searchDestination.toLowerCase())
      );
    }

    if (selectedMode !== "all") {
      filtered = filtered.filter((t) => t.mode === selectedMode);
    }

    const getEffectivePrice = (t) =>
      t.basePrice * (t.dynamicPricing?.multiplier || 1);

    if (sortOption === "price-asc") {
      filtered.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortOption === "price-desc") {
      filtered.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortOption === "time-asc") {
      filtered.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    } else if (sortOption === "time-desc") {
      filtered.sort((a, b) => b.departureTime.localeCompare(a.departureTime));
    } else if (sortOption === "seats-desc") {
      filtered.sort((a, b) => b.availableSeats - a.availableSeats);
    } else if (sortOption === "seats-asc") {
      filtered.sort((a, b) => a.availableSeats - b.availableSeats);
    }

    return filtered;
  }, [trips, selectedMode, sortOption, searchSource, searchDestination]);

  return (
    <div className="user-dashboard-modern-wrap">
      <div className="user-dashboard-date-row">
        {next7Days.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`user-dashboard-date-btn ${
              selectedDate === date ? "user-dashboard-date-btn-active" : ""
            }`}
          >
            {new Date(date).toLocaleDateString("en-IN", {
              weekday: "short",
              day: "numeric",
            })}
          </button>
        ))}
      </div>

      <div className="user-dashboard-filter-card">
        <input
          className="user-dashboard-input"
          placeholder="Source"
          value={searchSource}
          onChange={(e) => setSearchSource(e.target.value)}
        />

        <input
          className="user-dashboard-input"
          placeholder="Destination"
          value={searchDestination}
          onChange={(e) => setSearchDestination(e.target.value)}
        />

        <select
          className="user-dashboard-input"
          value={selectedMode}
          onChange={(e) => setSelectedMode(e.target.value)}
        >
          <option value="all">All</option>
          <option value="bus">Bus</option>
          <option value="train">Train</option>
          <option value="flight">Flight</option>
        </select>

        <select
          className="user-dashboard-input"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
          <option value="time-asc">Time ↑</option>
          <option value="time-desc">Time ↓</option>
          <option value="seats-desc">Seats (Most to Least)</option>
          <option value="seats-asc">Seats (Least to Most)</option>
        </select>
      </div>

      {loading && <div className="user-dashboard-state">Loading trips...</div>}

      {error && (
        <div className="user-dashboard-state user-dashboard-state-error">
          {error}
        </div>
      )}

      {!loading && !error && filteredAndSortedTrips.length === 0 && (
        <div className="user-dashboard-state">No trips available</div>
      )}

      {!loading && !error && filteredAndSortedTrips.length > 0 && (
        <Listings data={filteredAndSortedTrips} selectedDate={selectedDate} />
      )}
    </div>
  );
}
