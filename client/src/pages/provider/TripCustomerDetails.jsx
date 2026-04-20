import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./TripCustomerDetails.css";

const apiUrl = process.env.REACT_APP_API_URL;

const TripCustomerDetails = () => {
  const { tripId, travelDate } = useParams();
  const navigate = useNavigate();

  const [tripData, setTripData] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await axios.get(
          `${apiUrl}trips/provider/${tripId}/customers/${travelDate}`
        );
        if (res.data.success) {
          setTripData(res.data.data.trip);
          setCustomers(res.data.data.customers);
        } else {
          setError("Failed to load data");
        }
      } catch {
        setError("Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, [tripId, travelDate]);

  const totalSeats = customers.reduce(
    (sum, c) =>
      c.bookingStatus === "active"
        ? sum + (c.seatNumbers?.length || 0)
        : sum,
    0
  );

  const totalRevenue = customers.reduce(
    (sum, c) => sum + (c.pricePaid || 0),
    0
  );

  const filteredCustomers = customers.filter((c) => {
    const matchSearch =
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "all" || c.bookingStatus === filter;

    return matchSearch && matchFilter;
  });

  if (loading) {
    return <div className="trip-customer-loading">⏳ Loading...</div>;
  }

  if (error) {
    return <div className="trip-customer-error">{error}</div>;
  }

  return (
    <div className="trip-customer-page">
      <button
        onClick={() => navigate(-1)}
        className="trip-customer-back"
      >
        ← Back
      </button>

      <div className="trip-customer-summary-card">
        <h2 className="trip-customer-title">
          {tripData?.source} → {tripData?.destination}
        </h2>
        <p className="trip-customer-mode">{tripData?.mode}</p>
        <p className="trip-customer-date">📅 {travelDate}</p>

        <div className="trip-customer-stats">
          <div className="trip-customer-stat trip-customer-stat-indigo">
            <p>Seats Booked</p>
            <h4>{totalSeats}</h4>
          </div>

          <div className="trip-customer-stat trip-customer-stat-green">
            <p>Revenue</p>
            <h4>₹{totalRevenue.toFixed(2)}</h4>
          </div>

          <div className="trip-customer-stat trip-customer-stat-amber">
            <p>Customers</p>
            <h4>{customers.length}</h4>
          </div>
        </div>
      </div>

      <div className="trip-customer-controls">
        <input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="trip-customer-input trip-customer-search"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="trip-customer-input trip-customer-filter"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="trip-customer-table-wrap">
        <table className="trip-customer-table">
          <thead>
            <tr>
              <th className="trip-customer-col-name">Name</th>
              <th>Email</th>
              <th>Passengers</th>
              <th>Seats</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((c, i) => (
              <tr key={i}>
                <td className="trip-customer-name">{c.name}</td>
                <td>{c.email}</td>
                <td>
                  {c.passengerDetails?.map((p, idx) => (
                    <div key={idx}>
                      {p.name} ({p.age}/{p.gender})
                    </div>
                  ))}
                </td>
                <td>{c.seatNumbers?.join(", ")}</td>
                <td className="trip-customer-price">₹{c.pricePaid}</td>
                <td>
                  <span
                    className={`trip-customer-status ${
                      c.bookingStatus === "active"
                        ? "trip-customer-status-active"
                        : "trip-customer-status-cancelled"
                    }`}
                  >
                    {c.bookingStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <div className="trip-customer-empty">No customers found</div>
        )}
      </div>
    </div>
  );
};

export default TripCustomerDetails;
