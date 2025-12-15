import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import Login from "../components/auth/Login";
import { PublicRoute } from "./PublicRoute";
import Forbidden403 from "../components/shared/403";
import UsuarioPage from "../pages/UsuarioPage";
import { InventarioPage } from "../pages/InventarioPage";
import { DashBoardPage } from "../pages/DashBoardPage";


export const AppRoutes = () => {
  
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashBoardPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/inventario"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <InventarioPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/users"
          element={
            <PrivateRoute roles={["ADMIN"]}>
              <UsuarioPage />
            </PrivateRoute>
          }
        />
        
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ------- Errores ------- */}
        <Route path="/403" element={<Forbidden403 />} />

      </Routes>
    </BrowserRouter>
  );
};
