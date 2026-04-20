import React, { useEffect, useState } from "react";
import Search from "../components/search/Search";
import axios from "axios";
import Listings from "../components/tripList/Listings";
import "./Bus.css";

const apiUrl = process.env.REACT_APP_API_URL;

const Bus = () => {
  const [buses, setBuses] = useState([]);
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchCriteria, setSearchCriteria] = useState({
    source: "",
    destination: "",
    date: "",
  });

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${apiUrl}trips/buses`);
        const trips = res.data.data.trips || [];

        setBuses(trips);
        setFilteredBuses(trips);
      } catch {
        setError("❌ Failed to load buses");
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, []);

  useEffect(() => {
    let updated = [...buses];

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

    setFilteredBuses(updated);
  }, [buses, searchCriteria]);

  return (
    <div className="bus-page-wrap">
      <header className="bus-page-header">
        <h1 className="bus-page-title">🚌 Bus Booking</h1>
        <p className="bus-page-subtitle">Find and book buses easily</p>
      </header>

      <div className="bus-page-search-sticky">
        <Search onSearch={setSearchCriteria} />
      </div>

      <main className="bus-page-content">
        {loading && (
          <div className="bus-page-state-text">⏳ Loading buses...</div>
        )}

        {error && (
          <div className="bus-page-error-text">{error}</div>
        )}

        {!loading && !error && filteredBuses.length === 0 && (
          <div className="bus-page-state-text bus-page-state-empty">
            🚫 No buses found for your search
          </div>
        )}

        {!loading && !error && filteredBuses.length > 0 && (
          <>
            <h2 className="bus-page-results-title">
              Available Buses ({filteredBuses.length})
            </h2>

            <Listings
              data={filteredBuses}
              selectedDate={searchCriteria.date || new Date().toISOString().split("T")[0]}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default Bus;
