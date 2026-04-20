import React, { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import "./Listings.css";

const Api = process.env.REACT_APP_API_URL;

const Listings = ({ data = [], selectedDate }) => {
  const [stage, setStage] = useState("list");
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [numSeats, setNumSeats] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [passengerDetails, setPassengerDetails] = useState([]);

  const user = useSelector((state) => state.user || { _id: "guest123" });

  const travelDate = selectedDate || new Date().toISOString().split("T")[0];

  const price = (x) =>
    Math.ceil(x.basePrice * (x.dynamicPricing?.multiplier || 1));

  const handleBook = (trip) => {
    setSelectedTrip(trip);
    setStage("booking");
  };

  const handleProceedToPassengers = () => {
    if (numSeats < 1 || numSeats > selectedTrip.availableSeats) {
      alert("Invalid seat count");
      return;
    }

    setPassengerDetails(
      Array.from({ length: numSeats }, () => ({
        name: "",
        age: "",
        gender: "",
      }))
    );

    setStage("passengers");
  };

  const handlePassengerChange = (i, field, value) => {
    const updated = [...passengerDetails];
    updated[i][field] = value;
    setPassengerDetails(updated);
  };

  const handleProceedToPayment = () => {
    for (let i = 0; i < passengerDetails.length; i++) {
      const p = passengerDetails[i];
      if (!p.name || !p.age || !p.gender) {
        alert(`Fill details for passenger ${i + 1}`);
        return;
      }
    }

    setStage("payment");
  };

  const handleBackToBooking = () => {
    setStage("booking");
  };

  const handleBackToPassengers = () => {
    setStage("passengers");
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Select payment method");
      return;
    }

    try {
      await axios.post(`${Api}bookings/create`, {
        tripId: selectedTrip._id,
        customerId: user._id,
        passengerDetails,
        seatsBooked: numSeats,
        travelDate,
        method: paymentMethod,
      });
      setStage("success");
    } catch {
      alert("Booking failed");
    }
  };

  const resetFlow = () => {
    setStage("list");
    setSelectedTrip(null);
    setPassengerDetails([]);
    setNumSeats(1);
    setPaymentMethod("");
  };

  return (
    <div className="listings-modern-wrap">
      {stage === "list" && (
        <>
          {data.length === 0 ? (
            <div className="listings-modern-empty">No trips available for your current filters.</div>
          ) : (
            <div className="listings-modern-grid">
              {data.map((trip) => (
                <div key={trip._id} className="listings-modern-card">
                  <h3 className="listings-modern-route">
                    {trip.source} → {trip.destination}
                  </h3>

                  <p className="listings-modern-meta">
                    {trip.mode} • {trip.providerId?.companyName || "Provider"}
                  </p>

                  <p className="listings-modern-text">
                    🕒 {trip.departureTime} → {trip.arrivalTime}
                  </p>

                  <p className="listings-modern-text">
                    💺 {trip.availableSeats}/{trip.totalSeats}
                  </p>

                  <p className="listings-modern-price">₹ {price(trip)}</p>

                  <button
                    onClick={() => handleBook(trip)}
                    className="listings-modern-btn-primary"
                  >
                    Book Now 🚀
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {stage === "booking" && selectedTrip && (
        <div className="listings-modern-step-card">
          <h3 className="listings-modern-step-title">
            {selectedTrip.source} → {selectedTrip.destination}
          </h3>

          <p className="listings-modern-text">Travel date: {travelDate}</p>
          <p className="listings-modern-text">Price per seat: ₹{price(selectedTrip)}</p>
          <p className="listings-modern-text">Available: {selectedTrip.availableSeats}</p>

          <input
            type="number"
            value={numSeats}
            min={1}
            max={selectedTrip.availableSeats}
            onChange={(e) => setNumSeats(Number(e.target.value))}
            className="listings-modern-input"
          />

          <p className="listings-modern-total">Total: ₹{price(selectedTrip) * numSeats}</p>

          <div className="listings-modern-actions">
            <button
              onClick={handleProceedToPassengers}
              className="listings-modern-btn-primary"
            >
              Next →
            </button>
            <button
              onClick={resetFlow}
              className="listings-modern-btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {stage === "passengers" && (
        <div className="listings-modern-step-card listings-modern-step-wide">
          <h3 className="listings-modern-step-title">Passenger Details</h3>

          {passengerDetails.map((p, i) => (
            <div key={i} className="listings-modern-passenger-row">
              <input
                placeholder="Name"
                value={p.name}
                onChange={(e) => handlePassengerChange(i, "name", e.target.value)}
                className="listings-modern-input"
              />

              <input
                placeholder="Age"
                type="number"
                value={p.age}
                onChange={(e) => handlePassengerChange(i, "age", e.target.value)}
                className="listings-modern-input"
              />

              <select
                value={p.gender}
                onChange={(e) => handlePassengerChange(i, "gender", e.target.value)}
                className="listings-modern-input"
              >
                <option value="">Gender</option>
                <option>M</option>
                <option>F</option>
                <option>O</option>
              </select>
            </div>
          ))}

          <div className="listings-modern-actions">
            <button
              onClick={handleProceedToPayment}
              className="listings-modern-btn-primary"
            >
              Proceed to Payment →
            </button>
          </div>

          <div className="listings-modern-actions listings-modern-actions-split">
            <button
              onClick={handleBackToBooking}
              className="listings-modern-btn-secondary"
            >
              ← Back
            </button>
            <button
              onClick={resetFlow}
              className="listings-modern-btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {stage === "payment" && (
        <div className="listings-modern-step-card">
          <h3 className="listings-modern-step-title">Payment</h3>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="listings-modern-input"
          >
            <option value="">Select Method</option>
            <option value="upi">UPI</option>
            <option value="credit_card">Card</option>
            <option value="wallet">Wallet</option>
            <option value="netbanking">Net Banking</option>
          </select>

          <div className="listings-modern-actions listings-modern-actions-top">
            <button
              onClick={handlePayment}
              className="listings-modern-btn-primary"
            >
              Pay ₹{price(selectedTrip) * numSeats}
            </button>
          </div>

          <div className="listings-modern-actions listings-modern-actions-split">
            <button
              onClick={handleBackToPassengers}
              className="listings-modern-btn-secondary"
            >
              ← Back
            </button>
            <button
              onClick={resetFlow}
              className="listings-modern-btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {stage === "success" && (
        <div className="listings-modern-step-card listings-modern-success-card">
          <h3 className="listings-modern-success-title">🎉 Booking Successful!</h3>

          <p className="listings-modern-text">
            {numSeats} seat(s) booked for {selectedTrip.source} → {selectedTrip.destination} on {travelDate}
          </p>

          <p className="listings-modern-total">Total Paid: ₹{price(selectedTrip) * numSeats}</p>

          <button onClick={resetFlow} className="listings-modern-btn-primary">
            Back to Trips
          </button>
        </div>
      )}
    </div>
  );
};

export default Listings;
