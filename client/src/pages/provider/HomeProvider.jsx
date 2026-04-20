import React from 'react';
import { useSelector } from 'react-redux';
import ProviderDashboard from './ProviderDashboard';
import './HomeProvider.css';

const HomeProvider = () => {
  const user = useSelector((state) => state.user || {});

  return (
    <div className="home-provider-page">
      <div className="home-provider-shell">
        <header className="home-provider-header">
          <h1 className="home-provider-title">Provider Console</h1>
          <p className="home-provider-subtitle">
            Welcome {user.name || 'Provider'}, manage trips, schedules, and inventory from one place.
          </p>
        </header>

        <section className="home-provider-content">
          <ProviderDashboard />
        </section>
      </div>
    </div>
  );
};

export default HomeProvider;
