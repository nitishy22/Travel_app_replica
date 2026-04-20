import React, { useState } from 'react';
import './auth.css';
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setToken, setUser } from '../../redux/userSlice';
import { saveState } from '../../redux/localStorage';
import { store } from '../../redux/store';

const apiUrl = process.env.REACT_APP_API_URL;

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    role: "customer"
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  }

  function handleLogin() {
    const API = apiUrl + "users/login";

    axios.post(API, loginData)
      .then(res => {
        dispatch(setUser(res.data.data.user));
        dispatch(setToken(res.data.token));
        saveState(store.getState());
        localStorage.setItem('token', res.data.token);

        if (res.data.data.user.role === "provider") {
          navigate("/home/provider");
        } else {
          navigate("/home");
        }
      })
      .catch(() => alert("Error occurred"));
  }

  return (
    <div className="login-modern-wrap">
      <div className="login-modern-pattern" aria-hidden="true">
        🚆 🚌 ✈️ 🚕 🚆 🚌 ✈️ 🚕
      </div>
      <div className="login-modern-glow" aria-hidden="true"></div>

      <div className="login-modern-card">
        <h2 className="login-modern-title">
          🚆 Travel Booking
        </h2>
        <p className="login-modern-subtitle">
          Book buses, trains & flights easily
        </p>

        <div className="login-modern-field">
          <span className="login-modern-icon">📧</span>
          <input
            type="email"
            name="email"
            value={loginData.email}
            onChange={handleChange}
            placeholder="Email"
            className="login-modern-input"
          />
        </div>

        <div className="login-modern-field">
          <span className="login-modern-icon">🔒</span>
          <input
            type={show ? "text" : "password"}
            name="password"
            value={loginData.password}
            onChange={handleChange}
            placeholder="Password"
            className="login-modern-input login-modern-input-password"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="login-modern-eye"
          >
            {show ? "🙈" : "👁"}
          </button>
        </div>

        <div className="login-modern-field">
          <select
            name="role"
            value={loginData.role}
            onChange={handleChange}
            className="login-modern-input login-modern-select"
          >
            <option value="customer">Customer</option>
            <option value="provider">Provider</option>
          </select>
        </div>

        <div className="login-modern-forgot">
          <a href="#" className="login-modern-link">
            Forgot password?
          </a>
        </div>

        <button
          type="button"
          onClick={handleLogin}
          className="login-modern-btn"
        >
          Login 🚀
        </button>

        <p className="login-modern-signup">
          Don’t have an account?
          <Link to="/SignUp" className="login-modern-link login-modern-signup-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;