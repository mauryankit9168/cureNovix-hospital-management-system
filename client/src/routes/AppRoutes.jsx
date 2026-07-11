import { Routes, Route } from "react-router-dom";

// Pages
import Login from "../pages/auth/Login";
import Dashboard from "../pages/admin/Dashboard";
import DoctorDashboard from "../pages/doctor/DoctorDashboard";
import PatientDashboard from "../pages/patient/PatientDashboard";
import ReceptionistDashboard from "../pages/receptionist/ReceptionistDashboard";
import NotFound from "../pages/error/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/doctor" element={<DoctorDashboard />} />

      <Route path="/patient" element={<PatientDashboard />} />

      <Route
        path="/receptionist"
        element={<ReceptionistDashboard />}
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;