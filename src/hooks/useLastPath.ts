import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const useLastPath = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/login") {
      localStorage.setItem("lastPath", location.pathname);
    }
  }, [location]);

};