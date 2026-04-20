import React, { useEffect, useState } from "react";
import Search from "../components/search/Search";
import axios from "axios";
import Listings from "../components/tripList/Listings";
import "./Flight.css";

const apiUrl = process.env.REACT_APP_API_URL;

const Flight = () => {
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchCriteria, setSearchCriteria] = useState({
    source: "",
    destination: "",
    date: "",
  });

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${apiUrl}trips/flights`);
        const trips = res.data.data.trips || [];

        setFlights(trips);
        setFilteredFlights(trips);
      } catch {
        setError("❌ Failed to load flights");
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, []);

  useEffect(() => {
    let updated = [...flights];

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

    setFilteredFlights(updated);
  }, [flights, searchCriteria]);

  return (
    <div className="flight-page-wrap">
      <header className="flight-page-header">
        <h1 className="flight-page-title">✈️ Flight Booking</h1>
        <p className="flight-page-subtitle">Discover flights and reserve seats in minutes</p>
      </header>

      <div className="flight-page-search-sticky">
        <Search onSearch={setSearchCriteria} />
      </div>

      <main className="flight-page-content">
        {loading && (
          <div className="flight-page-state-text">⏳ Loading flights...</div>
        )}

        {error && (
          <div className="flight-page-error-text">{error}</div>
        )}

        {!loading && !error && filteredFlights.length === 0 && (
          <div className="flight-page-state-text flight-page-state-empty">
            🚫 No flights found for your search
          </div>
        )}

        {!loading && !error && filteredFlights.length > 0 && (
          <>
            <h2 className="flight-page-results-title">
              Available Flights ({filteredFlights.length})
            </h2>

            <Listings
              data={filteredFlights}
              selectedDate={searchCriteria.date || new Date().toISOString().split("T")[0]}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default Flight;

