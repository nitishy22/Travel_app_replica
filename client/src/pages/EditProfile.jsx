import React, { useState } from "react";
import { useSelector } from "react-redux";
import "./EditProfile.css";

const EditProfile = () => {
  const user = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "Customer",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "email") {
      setOtpSent(false);
      setEmailVerified(false);
    }
  };

  const handleSendOtp = () => {
    if (!formData.email) return alert("Enter email first");

    setOtpSent(true);
    alert("OTP sent (mock)");
  };

  const handleVerifyOtp = () => {
    if (otp === "123456") {
      setEmailVerified(true);
    } else {
      alert("Invalid OTP");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (otpSent && !emailVerified) {
      return alert("Verify email first");
    }

    console.log("Updated:", formData);
    alert("Profile updated!");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          👤 Edit Profile
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="label">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-style"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="label">Email</label>

            <div className="flex gap-2">
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-style flex-1"
              />

              <button
                type="button"
                onClick={handleSendOtp}
                disabled={emailVerified}
                className={`px-3 rounded-lg text-sm otp-btn ${
                  emailVerified ? "otp-btn-verified" : "otp-btn-send"
                }`}
              >
                {emailVerified ? "✔ Verified" : "Send OTP"}
              </button>
            </div>
          </div>

          {otpSent && !emailVerified && (
            <div>
              <label className="label">Verify OTP</label>

              <div className="flex gap-2">
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="input-style flex-1"
                  placeholder="Enter OTP"
                />

                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="otp-btn otp-btn-verify"
                >
                  Verify
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="label">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="input-style"
            />
          </div>

          <div>
            <label className="label">Role</label>
            <input
              value={formData.role}
              disabled
              className="input-style bg-gray-100 cursor-not-allowed"
            />
          </div>

          <button className="btn-primary w-full mt-3">
            Save Changes 💾
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
