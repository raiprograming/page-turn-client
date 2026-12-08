import { Navigate, Outlet } from "react-router";
import useProtectedUserRoute from "./use-protected-user-route";

function ProtectedUserRoute({ fallbackPath = '/profile' }) {
  const { isLoggedIn, rememberRedirect } = useProtectedUserRoute();

  if (!isLoggedIn) {
    rememberRedirect();
    return <Navigate to={fallbackPath} replace />;
  }

  return <Outlet />;
}

export default ProtectedUserRoute;
