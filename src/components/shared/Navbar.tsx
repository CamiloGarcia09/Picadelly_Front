import { Avatar } from "@mui/material";
import { Logout } from "@mui/icons-material";
import React from "react";
import type { User } from "../../interfaces";
import { useAuth } from "../auth";
import {
    Menu,
} from "@mui/icons-material";

export interface NavbarProps {
    user?: User | null;
    collapsed: boolean;
    setCollapsed: (v: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, collapsed, setCollapsed }) => {
    const { logout } = useAuth();

    return (
        <nav className="nav-bar">
            {/* IZQUIERDA */}
            <div className="nav-left">
                <div className="nav-brand">
                    <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
                        <Menu />
                    </button>
                    <span className="nav-logo-icon">🍓</span>
                </div>
            </div>
    
            <div className="nav-right">
                <Avatar sx={{ width: 36, height: 36 }} />

                <div className="nav-user-info">
                    <span className="nav-user-name">{user?.nombre || "Usuario"}</span>
                    <span className="nav-user-email">{user?.email || "email@example.com"}</span>
                </div>

                <Logout
                    className="nav-logout-icon"
                    onClick={() => {
                        logout();
                        window.location.href = "/login";
                    }}
                />
            </div>
        </nav>
    );
};

export default Navbar;
