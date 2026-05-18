import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import Login from "./pages/auth/Login";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Checkins from "./pages/employee/Checkins";
import AuditLogs from "./pages/admin/AuditLogs";

function App() {
  return (
    <Routes>

  <Route path="/" element={<Login />} />

  <Route
    path="/employee"
    element={
      <ProtectedRoute allowedRole="employee">
        <EmployeeDashboard />
      </ProtectedRoute>
    }
  />
  <Route
  path="/checkins"
  element={
    <ProtectedRoute allowedRole="employee">
      <Checkins />
    </ProtectedRoute>
  }
/>

  <Route
    path="/manager"
    element={
      <ProtectedRoute allowedRole="manager">
        <ManagerDashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/admin"
    element={
      <ProtectedRoute allowedRole="admin">
        <AdminDashboard />
      </ProtectedRoute>
    }
  />
  <Route
  path="/audit-logs"
  element={
    <ProtectedRoute allowedRole="admin">
      <AuditLogs />
    </ProtectedRoute>
  }
/>

</Routes>
  );
}

export default App;