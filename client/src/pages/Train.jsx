import React, { useEffect, useState } from "react";
import Search from "../components/search/Search";
import axios from "axios";
import Listings from "../components/tripList/Listings";
import "./Train.css";

const apiUrl = process.env.REACT_APP_API_URL;

const Train = () => {
  const [trains, setTrains] = useState([]);
  const [filteredTrains, setFilteredTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchCriteria, setSearchCriteria] = useState({
    source: "",
    destination: "",
    date: "",
  });

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${apiUrl}trips/trains`);
        const trips = res.data.data.trips || [];

        setTrains(trips);
        setFilteredTrains(trips);
      } catch {
        setError("❌ Failed to load trains");
      } finally {
        setLoading(false);
      }
    };

    fetchTrains();
  }, []);

  useEffect(() => {
    let updated = [...trains];

    if (searchCriteria.source) {
      updated = updated.filter((t) =>
        t.source?.toLowerCase().includes(searchCriteria.source.toLowerCase())
      );
    }

    if (searchCriteria.destination) {
      updated = updated.filter((t) =>
        t.destination?.toLowerCase().includes(searchCriteria.destination.toLowerCase())
      );
    }

    if (searchCriteria.date) {
      updated = updated.filter((t) => {
        const d = t.travelDate || t.date || t.departureDate;
        return d ? String(d).slice(0, 10) === searchCriteria.date : true;
      });
    }

    setFilteredTrains(updated);
  }, [trains, searchCriteria]);

  return (
    <div className="train-page-wrap">
      <header className="train-page-header">
        <h1 className="train-page-title">🚆 Train Booking</h1>
        <p className="train-page-subtitle">Plan rail journeys with real-time availability</p>
      </header>

      <div className="train-page-search-sticky">
        <Search onSearch={setSearchCriteria} />
      </div>

      <main className="train-page-content">
        {loading && (
          <div className="train-page-state-text">⏳ Loading trains...</div>
        )}

        {error && (
          <div className="train-page-error-text">{error}</div>
        )}

        {!loading && !error && filteredTrains.length === 0 && (
          <div className="train-page-state-text train-page-state-empty">
            🚫 No trains found for your search
          </div>
        )}

        {!loading && !error && filteredTrains.length > 0 && (
          <>
            <h2 className="train-page-results-title">
              Available Trains ({filteredTrains.length})
            </h2>

            <Listings
              data={filteredTrains}
              selectedDate={searchCriteria.date || new Date().toISOString().split("T")[0]}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default Train;
