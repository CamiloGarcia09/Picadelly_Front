import { NavLink } from "react-router-dom";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import type { RootState } from "../../store";
import { useSelector } from "react-redux";

export default function Forbidden403() {
    const { user } = useSelector((state: RootState) => state.authUser);

    return (
        <div className="error403-container">
            <div className="error403-card">
                <div className="error403-icon">
                    <LockOutlinedIcon sx={{ fontSize: 70 }} />
                </div>

                <h1 className="error403-title">403</h1>
                <p className="error403-sub">Acceso denegado</p>

                <p className="error403-desc">
                    Hola {user?.nombre}, tu rol <strong>{user?.rol}</strong> no tiene
                    permisos para acceder a esta sección del panel.
                </p>

                <p className="error403-desc">
                    Si crees que esto es un error, por favor contacta a un administrador.
                </p>

                <NavLink to="/dashboard" className="error403-btn">
                    Volver al inicio
                </NavLink>
            </div>
        </div>
    );
}
