import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const authUser = JSON.parse(localStorage.getItem("authUser") || "null");
  const fallbackRole = localStorage.getItem("faculty")
    ? "faculty"
    : localStorage.getItem("student")
      ? "student"
      : null;
  const role = authUser?.role || fallbackRole;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles?.length && role && !allowedRoles.includes(role)) {
    return <Navigate to={role === "student" ? "/student-dashboard" : "/dashboard"} replace />;
  }

  return children;
}
