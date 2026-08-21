import { Routes, Route, Navigate } from "react-router-dom"
import MainLayout from "./components/MainLayout"
import VehicleList from "./pages/VehicleList"
import VehicleAdd from "./pages/VehicleAdd"
import Login from "./pages/Login"
import ProtectedRoute from "./components/ProtectedRoute"

export default function App() {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/vehicles" replace />} />
          <Route path="vehicles" element={<VehicleList />} />
          <Route path="vehicles/new" element={<VehicleAdd />} />
        </Route>
      </Route>
    </Routes>
  )
}