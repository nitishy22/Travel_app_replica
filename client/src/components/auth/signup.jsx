import './auth.css';
import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setToken, setUser } from '../../redux/userSlice';
import { saveState } from '../../redux/localStorage';
import { store } from '../../redux/store';

const apiUrl = process.env.REACT_APP_API_URL;


const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [step, setStep] = useState("signup");
  const [apiOtp, setApiOtp] = useState("");

  const [loginData, setLoginData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "customer",
    otp: "",
    companyName: "",
    service: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  }

  async function handleContinue() {
    try {
      const res = await axios.post(apiUrl + "users/sendotp", {
        email: loginData.email
      });
      setApiOtp(res.data.otp);
      setStep("otp");
    } catch {
      alert("Failed to send OTP");
    }
  }

  function handleSignup() {
    if (apiOtp !== loginData.otp) {
      alert("OTP not matched!");
      return;
    }

    axios.post(apiUrl + "users/signup", {
      name: loginData.name,
      email: loginData.email,
      password: loginData.password,
      role: loginData.role,
      phone: loginData.phone,
      companyName: loginData.companyName,
      servicesOffered: loginData.service
    })
      .then(res => {
        alert("Signup successful!");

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
        🚆 🚌 ✈️ 🚕 🚆 🚌
      </div>
      <div className="login-modern-glow" aria-hidden="true"></div>

      <div className="login-modern-card">
        <h2 className="login-modern-title">✈️ Create Account</h2>
        <p className="login-modern-subtitle">Join and start booking your trips</p>

        {step === "signup" && (
          <>
            <div className="login-modern-field">
              <input
                type="text"
                name="name"
                value={loginData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="login-modern-input"
              />
            </div>

            <div className="login-modern-field">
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
              <input
                type="text"
                name="phone"
                value={loginData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="login-modern-input"
              />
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

            <button
              type="button"
              onClick={handleContinue}
              className="login-modern-btn"
            >
              Continue →
            </button>
          </>
        )}

        {step === "otp" && (
          <>
            <p className="signup-otp-label">
              Enter OTP sent to <b>{loginData.email}</b>
            </p>

            <input
              type="text"
              name="otp"
              value={loginData.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
              className="login-modern-input"
            />

            {loginData.role === "provider" && (
              <>
                <input
                  type="text"
                  name="companyName"
                  value={loginData.companyName}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="login-modern-input signup-extra-field"
                />

                <input
                  type="text"
                  name="service"
                  value={loginData.service}
                  onChange={handleChange}
                  placeholder="Service Offered"
                  className="login-modern-input signup-extra-field"
                />
              </>
            )}

            <button
              type="button"
              onClick={handleSignup}
              className="login-modern-btn signup-submit-btn"
            >
              Sign Up 🚀
            </button>
          </>
        )}

        <p className="login-modern-signup">
          Already have an account?
          <Link to="/Login" className="login-modern-link login-modern-signup-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
