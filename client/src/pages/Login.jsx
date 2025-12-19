import { useState } from "react";
import axios from "axios";
import { useAppContext } from "../context/ContextApi.jsx";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("PHONE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser,navigate } = useAppContext();

  const BASE_URL = "http://localhost:5000/api/auth";


  const sendOTP = async () => {
    setError("");

    if (!phone || phone.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${BASE_URL}/login-otp`, {
        phone: `+91${phone}`,
      });
      
      setStep("OTP");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    setError("");

    if (!otp || otp.length !== 6) {
      setError("Enter a valid 6-digit OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${BASE_URL}/verify-otp`, {
        phone: `+91${phone}`,
        otp,
      });

      localStorage.setItem("token", res.data.token);
      setUser(true)
      navigate("/book");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-primary justify-center items-center h-[90vh]">
      <div className="bg-white p-6 rounded-4xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">
          {step === "PHONE" ? "Login" : "Verify OTP"}
        </h2>

        {/* PHONE STEP */}
        {step === "PHONE" && (
          <>
            <input
              type="text"
              placeholder="Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border rounded-full px-4 py-2 font-medium w-full mb-3"
            />

            <button
              onClick={sendOTP}
              disabled={loading}
              className="bg-black rounded-full text-white w-full py-2 disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        )}

        {/* OTP STEP */}
        {step === "OTP" && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="border rounded-full px-4 py-2 font-medium w-full mb-3 text-center tracking-widest"
            />

            <button
              onClick={verifyOTP}
              disabled={loading}
              className="bg-black rounded-full text-white w-full py-2 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={() => setStep("PHONE")}
              className="text-sm text-gray-600 mt-2 w-full text-center"
            >
              Change number
            </button>
          </>
        )}

        {/* ERROR */}
        {error && (
          <p className="text-red-900 font-medium text-sm mt-3 text-center">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
