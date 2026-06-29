import {
    LayoutDashboard,
    BookOpen,
    BarChart3,
    User,
    LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

function Sidebar() {

    const { user, logout } = useAuth();
    
    const navigate = useNavigate();

    const professorLinks = [
        {
            label: "Dashboard",
            path: "/professor/dashboard",
            icon: LayoutDashboard,
        },
        {
            label: "Classes",
            path: "/professor/classes",
            icon: BookOpen,
        },
        {
            label: "Analytics",
            path: "/professor/analytics",
            icon: BarChart3,
        },
    ];

    const studentLinks = [
        {
            label: "Dashboard",
            path: "/student/dashboard",
            icon: LayoutDashboard,
        },
        {
            label: "My Classes",
            path: "/student/classes",
            icon: BookOpen,
        },
    ];

    const links =
        user?.role === "PROFESSOR"
            ? professorLinks
            : studentLinks;

    const profilePath =
        user?.role === "PROFESSOR"
            ? "/professor/profile"
            : "/student/profile";

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
            isActive
                ? "bg-slate-700 font-semibold text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`;

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    return (
        <aside className="flex h-screen w-64 flex-col bg-slate-900 text-white">

            <div className="border-b border-slate-700 p-6">

                <h1 className="text-3xl font-bold tracking-wide">
                    AttendEase
                </h1>

            </div>

            <nav className="flex-1 space-y-2 p-4">

                {links.map((link) => {

                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={linkClass}
                        >
                            <Icon size={20} />
                            <span>{link.label}</span>
                        </NavLink>
                    );

                })}

            </nav>

            <div className="border-t border-slate-700 p-4 space-y-2">

                <NavLink
                    to={profilePath}
                    className={linkClass}
                >
                    <User size={20} />
                    <span>Profile</span>
                </NavLink>

                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition-colors hover:bg-red-600 hover:text-white"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>

            </div>

        </aside>
    );

}

export default Sidebar;

