import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import type { ReactNode } from "react";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { accessToken } = useAuth(); // ✅ FIX

  if (!accessToken) return <Navigate to="/" />;

  return <>{children}</>;
};

export default ProtectedRoute;