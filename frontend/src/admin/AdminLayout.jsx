import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    ExternalLink,
    FileText,
    LayoutDashboard,
    LogOut,
    Menu,
    PlusCircle,
    Tags,
    User,
    X
} from "lucide-react";

const MENU_ITEMS = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    // { name: "Manage Blogs", path: "/admin/blogs", icon: FileText },
    // { name: "Categories", path: "/admin/categories", icon: Tags },
    { name: "Add New Blog", path: "/admin/add-blog", icon: PlusCircle }
];

function getStoredAdmin() {
    try {
        const raw = localStorage.getItem("admin");
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

/**
 * Simple shared layout shell for admin pages.
 */
function AdminLayout({ title, subtitle, actions, children }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const admin = getStoredAdmin();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        navigate("/admin/login", { replace: true });
    };

    const isActive = (path) => {
        if (path === "/admin") {
            return location.pathname === "/admin";
        }
        return location.pathname.startsWith(path);
    };

    const sidebarContent = (
        <div className="flex h-full flex-col border-r border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                <Link to="/admin">
                    <span className="text-2xl font-bold text-purple-700">
                        Blog<span className="text-gray-900">Admin</span>
                    </span>
                    <p className="mt-0.5 text-xs text-gray-500">
                        Content Management
                    </p>
                </Link>

                <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 md:hidden"
                    aria-label="Close navigation"
                >
                    <X size={20} />
                </button>
            </div>

            <nav className="flex-1 p-4">
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Menu
                </p>

                <div className="space-y-1">
                    {MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                                    active
                                        ? "bg-purple-50 text-purple-700"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                }`}
                            >
                                <Icon size={18} />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            <div className="space-y-1 border-t border-gray-200 p-4">
                <Link
                    to="/"
                    className="flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                >
                    <span>View Site</span>
                    <ExternalLink size={16} />
                </Link>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 md:flex">
            <aside className="hidden w-64 shrink-0 md:sticky md:top-0 md:block md:h-screen">
                {sidebarContent}
            </aside>

            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex md:hidden">
                    <div
                        className="fixed inset-0 bg-black/40"
                        onClick={() => setMobileOpen(false)}
                    />
                    <div className="relative z-10 w-64">{sidebarContent}</div>
                </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="border-b border-gray-200 bg-white px-5 py-4 md:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMobileOpen(true)}
                                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 md:hidden"
                                aria-label="Open navigation"
                            >
                                <Menu size={20} />
                            </button>
                            <div>
                                <h1 className="text-xl font-semibold text-gray-800">
                                    {title}
                                </h1>
                                {subtitle && (
                                    <p className="text-sm text-gray-500">{subtitle}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {actions}
                            <div className="flex items-center gap-2.5">
                                <div className="rounded-full bg-purple-100 p-2 text-purple-700">
                                    <User size={18} />
                                </div>
                                <span className="hidden text-sm font-medium text-gray-700 sm:block">
                                    {admin?.name || admin?.email || "Administrator"}
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-5 md:p-8">
                    <div className="mx-auto max-w-5xl">{children}</div>
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
