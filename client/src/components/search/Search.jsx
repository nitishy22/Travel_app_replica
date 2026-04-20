import React, { useState } from 'react';
import './Search.css';

const Search = ({ onSearch }) => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const handleClick = () => {
    const criteria = { source, destination, date };
    console.log(criteria);
    if (typeof onSearch === "function") {
      onSearch(criteria);
    }
  };

  return (
    <div className="search-modern-wrap">
      <div className="search-modern-card">
        <h2 className="search-modern-title">🔍 Search Trips</h2>

        <div className="search-modern-grid">
          <div className="search-modern-field">
            <span className="search-modern-icon">📍</span>
            <input
              placeholder="Source"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="search-modern-input"
            />
          </div>

          <div className="search-modern-field">
            <span className="search-modern-icon">🏁</span>
            <input
              placeholder="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="search-modern-input"
            />
          </div>

          <div className="search-modern-field">
            <span className="search-modern-icon">📅</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="search-modern-input"
            />
          </div>

          <button onClick={handleClick} className="search-modern-btn">
            Search 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default Search;
