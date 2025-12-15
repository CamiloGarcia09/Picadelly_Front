import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import { loginUser, getCurrentUser } from "../../../services/usuario/authServices";
import { clearSession, setAccessToken, setUser } from "../../../store";
import type { LoginRQ } from "../../../interfaces";
import type { RootState } from "../../../store";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (payload: LoginRQ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state: RootState) => state.authUser);

  const tokenFromCookie = Cookies.get("token");
  const userFromCookie = Cookies.get("user");
  const isAuthenticated = !!tokenFromCookie || !!token;

  useEffect(() => {
    if (tokenFromCookie && !token) {
      dispatch(setAccessToken(tokenFromCookie));
    }

    if (userFromCookie && !user) {
      try {
        dispatch(setUser(JSON.parse(userFromCookie)));
      } catch (error) {
        console.error("Error parsing user from cookie:", error);
      }
    }
  }, [dispatch, token, user, tokenFromCookie, userFromCookie]);

  const login = async (payload: LoginRQ) => {
    try {
      const { data: loginResp } = await loginUser(payload);

      if (!loginResp || !loginResp.token) {
        throw new Error("No se recibió un token válido.");
      }

      dispatch(setAccessToken(loginResp.token));
      Cookies.set("token", loginResp.token, {
        expires: 7,
        sameSite: "strict",
        secure: true,
      });

      const { data: userResp } = await getCurrentUser();

      if (!userResp) {
        throw new Error("No se pudo obtener la información del usuario.");
      }

      dispatch(setUser(userResp));
      Cookies.set("user", JSON.stringify(userResp), {
        expires: 7,
        sameSite: "strict",
        secure: true,
      });

    } catch (error: any) {
      console.error("Login error:", error);
      dispatch(clearSession());
      Cookies.remove("token");
      Cookies.remove("user");
      throw new Error(error?.response?.data?.message || "Error al iniciar sesión");
    }
  };


  const logout = () => {
    dispatch(clearSession());
    Cookies.remove("token");
    Cookies.remove("user");
  };

  useEffect(() => {
    if (!tokenFromCookie) return;

    let isChecking = false;
    let lastClickCheck = 0;

    const checkSession = async () => {
      if (isChecking) return;
      isChecking = true;

      try {
        const { data: me } = await getCurrentUser();

        if (me) {
          dispatch(setUser(me));
          Cookies.set("user", JSON.stringify(me), {
            expires: 7,
            sameSite: "strict",
          });
        }
      } catch (error) {
        console.error("Token expirado o inválido:", error);
        dispatch(clearSession());
        Cookies.remove("token");
        Cookies.remove("user");
        window.location.href = "/login";
      } finally {
        isChecking = false;
      }
    };

    const interval = setInterval(checkSession, 5 * 60 * 1000);

    window.addEventListener("popstate", checkSession);
    window.addEventListener("pushstate", checkSession);
    window.addEventListener("replacestate", checkSession);

    const clickHandler = () => {
      const now = Date.now();
      if (now - lastClickCheck > 5000) {
        lastClickCheck = now;
        checkSession();
      }
    };

    document.addEventListener("click", clickHandler);

    checkSession();

    return () => {
      clearInterval(interval);
      window.removeEventListener("popstate", checkSession);
      window.removeEventListener("pushstate", checkSession);
      window.removeEventListener("replacestate", checkSession);
      document.removeEventListener("click", clickHandler);
    };
  }, [tokenFromCookie, dispatch]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
