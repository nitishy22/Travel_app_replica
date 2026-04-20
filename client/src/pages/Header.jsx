import React, { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";
import { useNavigate, useLocation } from "react-router-dom";

import LogoutIcon from "@mui/icons-material/Logout";
import FlightIcon from "@mui/icons-material/Flight";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import TrainIcon from "@mui/icons-material/Train";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import "./Header.css";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.user || { name: "Guest" });

  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  // close dropdown
  useEffect(() => {
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="dashboard-header">
      {/* 🔥 BRAND */}
      <h2 onClick={() => navigate("/home")} className="brand">
        🚀 TravelApp
      </h2>

      {/* 🔥 NAVIGATION */}
      {user.role === "customer" && (
        <div className="service-options">
          <h3
            onClick={() => navigate("/home")}
            className={isActive("/home") ? "active" : ""}
          >
            All
          </h3>

          <h3
            onClick={() => navigate("/home/flights")}
            className={isActive("/home/flights") ? "active" : ""}
          >
            <FlightIcon fontSize="small" /> Flight
          </h3>

          <h3
            onClick={() => navigate("/home/trains")}
            className={isActive("/home/trains") ? "active" : ""}
          >
            <TrainIcon fontSize="small" /> Train
          </h3>

          <h3
            onClick={() => navigate("/home/buses")}
            className={isActive("/home/buses") ? "active" : ""}
          >
            <DirectionsBusIcon fontSize="small" /> Bus
          </h3>

        </div>
      )}

      {/* 🔥 USER MENU */}
      <div className="user-info" ref={containerRef}>

        <button
          className="profile-btn"
          onClick={() => setOpen((prev) => !prev)}
        >
          <AccountCircleIcon />
          <span>{user.name}</span>
        </button>

        <div className={`dropdown-menu ${open ? "open" : ""}`}>

          <button onClick={() => handleNavigate("/home/edit-profile")}>
            Edit Profile
          </button>

          {user.role === "customer" && (
          <>
              <button onClick={() => handleNavigate("/home/mybookings")}>
                My Bookings
              </button>

              <button onClick={() => handleNavigate("/home/upcomings")}>
                Upcoming Trips
              </button>
          </>
          )}

          <button className="logout-btn" onClick={handleLogout}>
            <LogoutIcon fontSize="small" /> Logout
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;
