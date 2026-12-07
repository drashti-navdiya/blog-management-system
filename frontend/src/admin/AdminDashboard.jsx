import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    BookOpen,
    FileText,
    FolderOpen,
    PlusCircle,
    Tags
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { getBlogs } from "../services/blogService";
import { getCategories } from "../services/categoryService";

function AdminDashboard() {
    const [blogs, setBlogs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const [blogsData, categoriesResponse] = await Promise.all([
                    getBlogs(),
                    getCategories()
                ]);
                setBlogs(Array.isArray(blogsData) ? blogsData : []);
                setCategories(
                    Array.isArray(categoriesResponse.data)
                        ? categoriesResponse.data
                        : []
                );
            } catch (error) {
                console.error("Error fetching dashboard summary:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);

    return (
        <AdminLayout
            title="Dashboard"
            subtitle="Manage your blog content"
            actions={
                <Link
                    to="/admin/add-blog"
                    className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-700"
                >
                    <PlusCircle size={16} />
                    <span>Add Blog</span>
                </Link>
            }
        >
            {/* Welcome Card */}
            <div className="mb-6 rounded-xl bg-purple-700 p-6 text-white md:p-8">
                <p className="mb-1 text-sm text-purple-200">Welcome back</p>
                <h2 className="mb-2 text-2xl font-bold md:text-3xl">
                    Blog Admin Dashboard
                </h2>
                <p className="mb-5 text-sm text-purple-100 md:text-base">
                    Manage your blogs and categories from one place.
                </p>
                <Link
                    to="/admin/add-blog"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
                >
                    <PlusCircle size={18} />
                    Create New Blog
                </Link>
            </div>

            {/* Stats */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Blogs</p>
                        <div className="rounded-lg bg-purple-100 p-2.5 text-purple-600">
                            <BookOpen size={20} />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-gray-900">
                        {loading ? "..." : blogs.length}
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Categories</p>
                        <div className="rounded-lg bg-blue-100 p-2.5 text-blue-600">
                            <FolderOpen size={20} />
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-gray-900">
                        {loading ? "..." : categories.length}
                    </p>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-gray-800">
                    Quick Actions
                </h3>
                <p className="mb-5 text-sm text-gray-500">
                    Choose what you want to manage.
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Link
                        to="/admin/blogs"
                        className="flex items-center justify-between rounded-xl border border-gray-200 p-4 transition hover:border-purple-400 hover:bg-purple-50"
                    >
                        <div className="flex items-center gap-3.5">
                            <div className="rounded-lg bg-purple-100 p-2.5 text-purple-600">
                                <FileText size={20} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    Manage Blogs
                                </h4>
                                <p className="text-sm text-gray-500">
                                    View, edit and delete blogs
                                </p>
                            </div>
                        </div>
                        <ArrowUpRight className="text-gray-400" size={18} />
                    </Link>

                    <Link
                        to="/admin/categories"
                        className="flex items-center justify-between rounded-xl border border-gray-200 p-4 transition hover:border-purple-400 hover:bg-purple-50"
                    >
                        <div className="flex items-center gap-3.5">
                            <div className="rounded-lg bg-blue-100 p-2.5 text-blue-600">
                                <Tags size={20} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    Manage Categories
                                </h4>
                                <p className="text-sm text-gray-500">
                                    Add, edit and delete categories
                                </p>
                            </div>
                        </div>
                        <ArrowUpRight className="text-gray-400" size={18} />
                    </Link>
                </div>
            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;
