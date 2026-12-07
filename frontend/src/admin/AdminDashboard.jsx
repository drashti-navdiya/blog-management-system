
import { Link, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    FileText,
    Tags,
    PlusCircle,
    LogOut,
    User,
    ArrowUpRight,
    BookOpen,
    FolderOpen,
    Activity
} from "lucide-react";

function AdminDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        navigate("/admin/login", { replace: true });
    };

    const menuItems = [
        {
            name: "Dashboard",
            path: "/admin",
            icon: LayoutDashboard
        },
        {
            name: "Manage Blogs",
            path: "/admin/blogs",
            icon: FileText
        },
        {
            name: "Categories",
            path: "/admin/categories",
            icon: Tags
        },
        {
            name: "Add New Blog",
            path: "/admin/add-blog",
            icon: PlusCircle
        }
    ];

    const stats = [
        {
            title: "Total Blogs",
            value: "Manage your posts",
            icon: BookOpen,
            color: "bg-purple-100 text-purple-600"
        },
        {
            title: "Categories",
            value: "Organize your blogs",
            icon: FolderOpen,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Quick Actions",
            value: "Create new content",
            icon: Activity,
            color: "bg-green-100 text-green-600"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">

                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-2xl font-bold text-purple-700">
                        Blog<span className="text-gray-900">Admin</span>
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">
                        Content Management Panel
                    </p>
                </div>

                <nav className="p-4 flex-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase mb-4 px-3">
                        Menu
                    </p>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className="flex items-center gap-3 px-4 py-3 mb-2 rounded-lg text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition"
                            >
                                <Icon size={20} />
                                <span className="font-medium">
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">

                {/* Top Navbar */}
                <header className="bg-white border-b border-gray-200 px-5 md:px-8 py-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            Dashboard
                        </h2>
                        <p className="text-sm text-gray-500">
                            Manage your blog content
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="bg-purple-100 text-purple-700 p-2 rounded-full">
                            <User size={22} />
                        </div>
                        <span className="font-medium text-gray-700 hidden sm:block">
                            Administrator
                        </span>
                    </div>
                </header>

                <div className="p-5 md:p-8">

                    {/* Welcome Section */}
                    <div className="bg-purple-700 rounded-2xl p-7 md:p-9 text-white mb-8">
                        <p className="text-purple-200 mb-2">
                            Welcome back!
                        </p>

                        <h1 className="text-3xl font-bold mb-3">
                            Blog Admin Dashboard
                        </h1>

                        <p className="text-purple-100 mb-6">
                            Manage your blogs, categories and content from one place.
                        </p>

                        <Link
                            to="/admin/add-blog"
                            className="inline-flex items-center gap-2 bg-white text-purple-700 px-5 py-3 rounded-lg font-semibold hover:bg-purple-50 transition"
                        >
                            <PlusCircle size={19} />
                            Create New Blog
                        </Link>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.title}
                                    className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition"
                                >
                                    <div className="flex items-center justify-between mb-5">
                                        <div>
                                            <p className="text-gray-500 text-sm">
                                                {stat.title}
                                            </p>
                                        </div>

                                        <div className={`p-3 rounded-xl ${stat.color}`}>
                                            <Icon size={23} />
                                        </div>
                                    </div>

                                    <p className="text-gray-700 font-semibold">
                                        {stat.value}
                                    </p>
                                </div>
                            );
                        })}

                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-2">
                            Quick Actions
                        </h2>

                        <p className="text-gray-500 text-sm mb-6">
                            Choose what you want to manage.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <Link
                                to="/admin/blogs"
                                className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
                                        <FileText size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            Manage Blogs
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            View, edit and delete blogs
                                        </p>
                                    </div>
                                </div>

                                <ArrowUpRight className="text-gray-400" />
                            </Link>

                            <Link
                                to="/admin/categories"
                                className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                                        <Tags size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            Manage Categories
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            Add, edit and delete categories
                                        </p>
                                    </div>
                                </div>

                                <ArrowUpRight className="text-gray-400" />
                            </Link>

                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
