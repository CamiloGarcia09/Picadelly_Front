import { NavLink } from "react-router-dom";
import {
    Dashboard,
    People,
    Inventory,
    MonetizationOn,
    Logout,
    TableRestaurant
} from "@mui/icons-material";
import StoreIcon from '@mui/icons-material/Store';

import type { FC } from "react";
import { useAuth } from "../auth";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import cornerIcon from "../../assets/images/icon.png";

interface SidebarProps {
    collapsed: boolean;
}

const Sidebar: FC<SidebarProps> = ({ collapsed }) => {
    const { logout } = useAuth();
    const { user } = useSelector((state: RootState) => state.authUser);

    return (
        <aside className={`side-bar ${collapsed ? "collapsed" : ""}`}>
            <div className="side-top">
                {!collapsed && (
                    <div className="side-brand">
                        <img
                            src={cornerIcon}
                            alt="Picadelly decorativo"
                            className="nav-brand-icon"
                            style={{ width: '50px', height: 'auto' }}
                        />
                        <div className="nav-logo-text">
                            <span className="nav-logo-name">PICADELLY</span>
                            <span className="nav-logo-tag">Panel Administrativo</span>
                        </div>
                    </div>
                )}
            </div>

            <ul className="side-list">
                {user?.rol === "ADMIN" && (
                    <>
                        {
                            !collapsed &&
                            <div className="side-divider">
                                <span className="side-divider-text">Administrador</span>
                            </div>
                        }
                        <li>
                            <NavLink
                                to="/dashboard"
                                className={({ isActive }) =>
                                    isActive ? "side-item active" : "side-item"
                                }
                            >
                                <Dashboard className="side-icon" />
                                <span className="side-text">Dashboard</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/users"
                                className={({ isActive }) =>
                                    isActive ? "side-item active" : "side-item"
                                }
                            >
                                <People className="side-icon" />
                                <span className="side-text">Usuarios</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/inventario"
                                className={({ isActive }) =>
                                    isActive ? "side-item active" : "side-item"
                                }
                            >
                                <Inventory className="side-icon" />
                                <span className="side-text">Inventario</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/ventas"
                                className={({ isActive }) =>
                                    isActive ? "side-item active" : "side-item"
                                }
                            >
                                <MonetizationOn className="side-icon" />
                                <span className="side-text">Ventas</span>
                            </NavLink>
                        </li>
                        {
                            !collapsed &&
                            <div className="side-divider">
                                <span className="side-divider-text">Empleado</span>
                            </div>
                        }
                    </>
                )}


                <>
                    <li>
                        <NavLink
                            to="/mesas"
                            className={({ isActive }) =>
                                isActive ? "side-item active" : "side-item"
                            }
                        >
                            <TableRestaurant className="side-icon" />
                            <span className="side-text">Mesas</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/pedidos"
                            className={({ isActive }) =>
                                isActive ? "side-item active" : "side-item"
                            }
                        >
                            <StoreIcon className="side-icon" />
                            <span className="side-text">Pedidos</span>
                        </NavLink>
                    </li>
                </>


                <li className="spacer" aria-hidden />

                <li
                    className="side-item side-logout"
                    onClick={() => {
                        logout();
                        window.location.href = "/login";
                    }}
                >
                    <Logout className="side-icon" />
                    <span className="side-text">Salir</span>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;
