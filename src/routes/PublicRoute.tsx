import { Navigate } from "react-router-dom";
import { useAuth } from "../components";
import type { JSX } from "@emotion/react/jsx-runtime";

interface Props {
    children: JSX.Element;
}

export const PublicRoute = ({ children }: Props) => {
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        const lastPath = localStorage.getItem("lastPath") || "/dashboard";
        return <Navigate to={lastPath} replace />;
    }

    return children;
};
