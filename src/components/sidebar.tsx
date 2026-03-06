import { RiCalendarCheckLine, RiBarChartBoxLine, RiMapPinLine, RiDashboardLine } from "@remixicon/react";
import { Link, useLocation } from "react-router-dom";

export function TopNav() {
    const location = useLocation();

    const navigation = [
        { name: "Overview", href: "/dashboard", icon: RiDashboardLine },
        { name: "Reservas", href: "/dashboard/reservas", icon: RiCalendarCheckLine },
        { name: "Seguimiento", href: "/dashboard/seguimiento", icon: RiBarChartBoxLine },
        { name: "Tours", href: "/dashboard/tours", icon: RiMapPinLine },
    ];

    return (
        <nav className="flex items-center gap-2">
            {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                    <Link
                        key={item.name}
                        to={item.href}
                        className={`group flex items-center gap-2 rounded-full px-3 py-1.5 text-label-sm font-medium transition-all ${isActive
                                ? "bg-bg-white-0 text-text-strong-950 shadow-regular-xs border border-stroke-soft-200"
                                : "text-text-sub-600 hover:bg-bg-soft-200 hover:text-text-strong-950 border border-transparent"
                            }`}
                    >
                        <item.icon
                            className={`h-4 w-4 shrink-0 transition-colors ${isActive ? "text-text-strong-950" : "text-text-soft-400 group-hover:text-text-strong-950"
                                }`}
                            aria-hidden="true"
                        />
                        {item.name}
                    </Link>
                );
            })}
        </nav>
    );
}
