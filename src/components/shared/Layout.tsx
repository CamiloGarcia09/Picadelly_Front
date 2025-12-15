
import Breadcrumb from "./Breadcrumb";
import Loader from "./Loader";
import type { NavbarProps } from "./Navbar";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useEffect, useState } from "react";

interface LayoutProps {
    children: React.ReactNode;
    user: NavbarProps["user"] | null;
}

export default function Layout({ children, user }: LayoutProps) {
    const [collapsed, setCollapsed] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const isMobile = window.innerWidth <= 768;
        setCollapsed(isMobile);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`layout ${collapsed ? "collapsed" : ""}`}>

            {loading && <Loader />}

            <Navbar user={user} collapsed={collapsed} setCollapsed={setCollapsed} />
            <Sidebar collapsed={collapsed} />

            <main className="page-content">
                <Breadcrumb labels={{ users: "Usuarios" }} />
                {children}
            </main>
        </div>
    );
}
