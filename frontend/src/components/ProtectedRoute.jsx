
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  // Redirect to login if admin is not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Allow access to protected pages
  return <Outlet />;
}

export default ProtectedRoute;

/*
Understand the code
- useAuth() checks the login status.
- Navigate redirects unauthenticated users to Login.
- Outlet displays the protected page when the user is authenticated.

*/