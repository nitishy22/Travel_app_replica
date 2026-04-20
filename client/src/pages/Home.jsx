import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import "./Home.css";

const Home = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="home-page-shell">
      <Header />

      <div className="home-body">
        {user?.role === "provider" && (
          <aside className={`home-sidebar ${sidebarOpen ? "home-sidebar-open" : "home-sidebar-collapsed"}`}>
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="home-sidebar-toggle"
              type="button"
            >
              ☰
            </button>

            <nav className="home-sidebar-nav">
              <button
                onClick={() => navigate("/home/provider")}
                className="home-nav-item"
                type="button"
                title="Dashboard"
              >
                🏠 {sidebarOpen && "Dashboard"}
              </button>

              <button
                onClick={() => navigate("/home/trips")}
                className="home-nav-item"
                type="button"
                title="My Trips"
              >
                📋 {sidebarOpen && "My Trips"}
              </button>

              <button
                onClick={() => navigate("/home/addtrip")}
                className="home-nav-item"
                type="button"
                title="Add Trip"
              >
                ➕ {sidebarOpen && "Add Trip"}
              </button>
            </nav>
          </aside>
        )}

        <main className="home-main-content">
          <div className="home-content-inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;

