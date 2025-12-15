import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import InstagramIcon from '@mui/icons-material/Instagram';
import cornerIcon from "../../assets/images/icon.png";
import { useAuth } from "./context";


const Login: React.FC = () => {
    const { login } = useAuth();

    const [document, setDocument] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);
        try {
            await login({
                username: document,
                password
            });
        } catch (error: any) {
            const backendMsg = error?.response?.data || 'Error al iniciar sesión. Por favor, intenta de nuevo.';
            setErrorMessage(backendMsg);
        }
    };


    return (
        <div className="login-page">
            <div className="login-berry-layer" />
            <div className="login-container">
                <div className="login-card login-card-simple login-card-elevated">
                    <header className="login-header">
                        <div className="login-brand-row">
                            <span className="login-brand-icon">🍓</span>
                            <div className="login-brand-text-block">
                                <span className="login-brand-name">Picadelly</span>
                                <span className="login-brand-tagline">Panel de administración</span>
                            </div>
                        </div>

                        <h1 className="login-title-strong">Bienvenido</h1>
                        <p className="login-subtitle-muted">
                            Inicia sesión para continuar.
                        </p>
                    </header>

                    <form onSubmit={handleSubmit} className="login-form clean-form">
                        <div className="form-group">
                            <label className="form-label" htmlFor="documentId">
                                Usuario
                            </label>
                            <TextField
                                id="documentId"
                                variant="outlined"
                                fullWidth
                                value={document}
                                onChange={(e) => setDocument(e.target.value)}
                                placeholder="Ingresa tu usuario"
                                size="small"
                                className="input-flat"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="password">
                                Contraseña
                            </label>
                            <TextField
                                id="password"
                                type="password"
                                variant="outlined"
                                fullWidth
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Ingresa tu contraseña"
                                size="small"
                                className="input-flat"
                            />
                        </div>
                        {errorMessage && (
                            <p
                                style={{
                                    color: "red",
                                    marginTop: "5px",
                                    fontSize: "14px",
                                    textAlign: "center",
                                }}
                            >
                                {errorMessage}
                            </p>
                        )}

                        <Button
                            type="submit"
                            fullWidth
                            className="btn-primary-fresa"
                        >
                            Iniciar sesión
                        </Button>
                    </form>

                    <div className="login-footer minimal-footer">
                        <a
                            href="https://www.instagram.com/picadelly_co/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link-ig"
                        >
                            <InstagramIcon className="social-ig-mui-icon" />
                            <span className="social-ig-text">@picadelly_co</span>
                        </a>
                    </div>
                </div>
            </div>
            <img
                src={cornerIcon}
                alt="Picadelly decorativo"
                className="login-corner-icon"
            />
        </div>
    );
};

export default Login;
