import React from "react";
import { Dashboard, Inventory, LocalOffer, People } from "@mui/icons-material";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

const getGreeting = (): { message: string; emoji: string } => {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) {
        return { message: "Buenos días", emoji: "☀️" };
    } else if (hour >= 12 && hour < 19) {
        return { message: "Buenas tardes", emoji: "🌤️" };
    } else {
        return { message: "Buenas noches", emoji: "🌙" };
    }
};
export const DashBoardPage: React.FC = () => {
    const { user } = useSelector((state: RootState) => state.authUser);
    // Función para obtener el saludo según la hora

    const greeting = getGreeting();

    // Datos de ejemplo para el dashboard
    const stats = [
        { 
            title: "Insumos Disponibles", 
            value: 120, 
            icon: <Inventory style={{ color: "#ff3b80" }} /> 
        },
        { 
            title: "Ventas Hoy", 
            value: 15, 
            icon: <LocalOffer style={{ color: "#d73371" }} /> 
        },
        { 
            title: "Bajo Stock", 
            value: 8, 
            icon: <Dashboard style={{ color: "#ff8aa0" }} /> 
        },
        { 
            title: "Usuarios Activos", 
            value: 5, 
            icon: <People style={{ color: "#b7668d" }} /> 
        },
    ];

    return (
        <main className="dashboard-main">
            <div className="dashboard-welcome">
                <h2>
                    <span className="dashboard-welcome-emoji">{greeting.emoji}</span>
                    {greeting.message}, {user?.nombre || ""}!
                </h2>
            </div>

            <div className="dashboard-grid">
                {stats.map((stat) => (
                    <div key={stat.title} className="dashboard-card">
                        <div className="dashboard-card-icon">{stat.icon}</div>
                        <div className="dashboard-card-content">
                            <p className="dashboard-card-title">{stat.title}</p>
                            <p className="dashboard-card-value">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};