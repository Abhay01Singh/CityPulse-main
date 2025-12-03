// components/RequireAdmin.jsx
import { useAppContext } from "../context/AppContext";
import { Navigate } from "react-router-dom";

export default function RequireAdmin({ children }) {
  const { user } = useAppContext();
  if (!user || user.role !== "admin") {
    return <Navigate to="/societies" replace />;
  }
  return children;
}
