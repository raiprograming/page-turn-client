import { Navigate, Outlet, useLocation } from "react-router";
import IsUserLoggedIn from "../helpers/IsUserLoggedIn";

function ProtectedUserRoute({ fallbackPath = '/profile' }) {
  const location = useLocation();

  if (!IsUserLoggedIn()) {
    // Remembered so use-login can send the user back after login (survives the Google redirect)
    sessionStorage.setItem('postLoginRedirect', location.pathname + location.search);
    return <Navigate to={fallbackPath} replace />;
  }

  return <Outlet />;
}

export default ProtectedUserRoute;
