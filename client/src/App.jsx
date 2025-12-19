import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import CustomerBooking from "./pages/CustomerBooking";
import Tracking from "./pages/Tracking";
import History from "./pages/History";
import DriverDashboard from "./pages/DriverDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/book" element={<CustomerBooking />} />
        <Route path="/track" element={<Tracking />} />
        <Route path="/history" element={<History />} />
        <Route path="/driver" element={<DriverDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}
