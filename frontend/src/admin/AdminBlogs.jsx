import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search } from "lucide-react";
import AdminLayout from "./AdminLayout";
import ConfirmModal from "../components/ConfirmModal";
import { deleteBlog, getBlogs } from "../services/blogService";

function AdminBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [feedback, setFeedback] = useState(null);
    const [blogToDelete, setBlogToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getBlogs();
                setBlogs(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const categories = [
        "All",
        ...Array.from(
            new Set(blogs.map((blog) => blog.category_name || "Uncategorized"))
        )
    ];

    const filteredBlogs = blogs.filter((blog) => {
        const category = blog.category_name || "Uncategorized";
        const matchesCategory =
            selectedCategory === "All" || category === selectedCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesQuery =
            !query ||
            blog.title?.toLowerCase().includes(query) ||
            blog.content?.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
    });

    const handleConfirmDelete = async () => {
        if (!blogToDelete) return;

        try {
            setDeleting(true);
            await deleteBlog(blogToDelete.id);
            setBlogs((prev) =>
                prev.filter((blog) => blog.id !== blogToDelete.id)
            );
            setFeedback({
                type: "success",
                message: "Blog deleted successfully."
            });
            setBlogToDelete(null);
        } catch (error) {
            console.error("Error deleting blog:", error);
            setFeedback({
                type: "error",
                message: "Failed to delete blog."
            });
        } finally {
            setDeleting(false);
        }
    };

    return (
        <AdminLayout
            title="Manage Blogs"
            subtitle="View, edit and delete your blog posts"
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
            {feedback && (
                <div
                    className={`mb-5 rounded-lg border px-4 py-3 text-sm ${
                        feedback.type === "success"
                            ? "border-green-200 bg-green-50 text-green-800"
                            : "border-red-200 bg-red-50 text-red-700"
                    }`}
                >
                    {feedback.message}
                </div>
            )}

            {/* Filter & Search Bar */}
            <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 sm:max-w-xs">
                    <Search
                        size={16}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        type="text"
                        placeholder="Search blogs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-purple-600"
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                                selectedCategory === cat
                                    ? "bg-purple-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <p className="text-sm text-gray-500">Loading blogs...</p>
            ) : filteredBlogs.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
                    No blogs found.
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredBlogs.map((blog) => (
                        <div
                            key={blog.id}
                            className="rounded-xl border border-gray-200 bg-white p-5"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                    <span className="inline-block rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-700">
                                        {blog.category_name || "Uncategorized"}
                                    </span>
                                    <h2 className="mt-2 text-lg font-semibold text-gray-900">
                                        {blog.title}
                                    </h2>
                                    <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                                        {blog.content}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    <Link
                                        to={`/admin/edit-blog/${blog.id}`}
                                        className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-amber-600"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => setBlogToDelete(blog)}
                                        className="rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <ConfirmModal
                open={Boolean(blogToDelete)}
                title="Delete Blog"
                message={
                    blogToDelete
                        ? `Are you sure you want to delete "${blogToDelete.title}"?`
                        : ""
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
                onCancel={() => !deleting && setBlogToDelete(null)}
            />
        </AdminLayout>
    );
}

export default AdminBlogs;
