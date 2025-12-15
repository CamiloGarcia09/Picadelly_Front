import { NavLink, useLocation } from "react-router-dom";
import type { FC } from "react";

interface BreadcrumbProps {
    labels?: Record<string, string>;
}

const Breadcrumb: FC<BreadcrumbProps> = ({ labels = {} }) => {
    const location = useLocation();

    const pathSegments = location.pathname
        .split("/")
        .filter(Boolean);

    const buildPath = (index: number) =>
        "/" + pathSegments.slice(0, index + 1).join("/");

    const formatLabel = (segment: string) => {
        return labels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    };

    return (
        <nav className="breadcrumb">
            <NavLink to="/" className="crumb">
                Inicio
            </NavLink>

            {pathSegments.map((segment, index) => {
                const path = buildPath(index);
                const isLast = index === pathSegments.length - 1;

                return (
                    <span key={path} className="crumb-wrapper">
                        <span className="crumb-separator">›</span>
                        {isLast ? (
                            <span className="crumb active">{formatLabel(segment)}</span>
                        ) : (
                            <NavLink to={path} className="crumb">
                                {formatLabel(segment)}
                            </NavLink>
                        )}
                    </span>
                );
            })}
        </nav>
    );
};

export default Breadcrumb;
