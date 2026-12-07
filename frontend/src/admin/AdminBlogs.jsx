
import { useEffect, useState } from "react";
import { getBlogs, deleteBlog } from "../services/blogService";

function AdminBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getBlogs();
                setBlogs(data);
            } catch (error) {
                console.log("Error fetching blogs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );
    
        if (!confirmDelete) return;
    
        try {
            await deleteBlog(id);
    
            setBlogs((previousBlogs) =>
                previousBlogs.filter((blog) => blog.id !== id)
            );
    
            alert("Blog deleted successfully!");
        } catch (error) {
            console.log("Error deleting blog:", error);
            alert("Failed to delete blog.");
        }
    };

    if (loading) {
        return <p className="p-6">Loading blogs...</p>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">
                Manage Blogs
            </h1>

            {blogs.length === 0 ? (
                <p>No blogs available.</p>
            ) : (
                <div className="space-y-4">
                    {blogs.map((blog) => (
                        <div
                            key={blog.id}
                            className="border rounded-lg p-4"
                        >
                            <h2 className="text-xl font-semibold">
                                {blog.title}
                            </h2>

                            <p className="text-gray-600">
                                Category: {blog.category_name || "Uncategorized"}
                            </p>

                            <p className="text-gray-500 mt-2">
                                {blog.content.substring(0, 100)}...
                            </p>

                            <button
                        onClick={() => window.location.href = `/admin/edit-blog/${blog.id}`}
                        className="bg-yellow-500 text-white px-4 py-2 rounded mt-3"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => handleDelete(blog.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded mt-3 ml-2"
                    >
                        Delete
                    </button>

                        </div>
                    ))}

                    
                </div>
            )}
        </div>
    );
}

export default AdminBlogs;
