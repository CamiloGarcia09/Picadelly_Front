import { Navigate } from "react-router-dom";
import type { JSX } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { useAuth } from "../components";
import Layout from "../components/shared/Layout";
import Cookies from "js-cookie";

interface Props {
  children: JSX.Element;
  roles?: string[];
}

export const PrivateRoute = ({ children, roles }: Props) => {
  const { isAuthenticated } = useAuth();
  const { user } = useSelector((state: RootState) => state.authUser);

  const cookieUser = Cookies.get("user");
  const finalUser = user || (cookieUser ? JSON.parse(cookieUser) : null);

  if (isAuthenticated && !finalUser) {
    return null; // o un Loader
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles && finalUser && !roles.includes(finalUser.rol)) {
    return <Navigate to="/403" replace />;
  }

  return <Layout user={finalUser}>{children}</Layout>;
};