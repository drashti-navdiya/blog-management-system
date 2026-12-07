import { useEffect, useState } from "react";
import { getBlogs } from "../services/blogService";
import { Link } from "react-router-dom";

function Blogs({ selectedCategory }) {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getBlogs();
                setBlogs(data);
            } catch (err) {
                setError("Failed to fetch blogs");
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const filteredBlogs =
    selectedCategory === "All"
        ? blogs
        : blogs.filter(
            (blog) => blog.category_name === selectedCategory
        );

    if (loading) {
        return <p className="text-center p-6">Loading blogs...</p>;
    }

    if (error) {
        return <p className="text-center p-6 text-red-500">{error}</p>;
    }

    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold mb-6">Latest Blogs</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBlogs.map((blog) => (
                    <div key={blog.id} className="border rounded-lg p-5 shadow-sm">
                        <h3 className="text-xl font-semibold mb-2">
                            {blog.title}
                        </h3>

                        <p className="text-gray-600 mb-3">
                            {blog.content.length > 100
                                ? blog.content.substring(0, 100) + "..."
                                : blog.content}
                        </p>
                        {/* <p className="text-sm text-purple-600">
                            Category: {blog.category_name || "Uncategorized"}
                        </p> */}

                        <Link
                            to={`/blogs/${blog.id}`}
                            className="mt-4 inline-block text-purple-600 font-semibold hover:underline"
                        >
                            Read More →
                        </Link>
                    </div>
                ))}
            </div>

            {blogs.length === 0 && (
                <p className="text-gray-500">No blogs available in this category.</p>
            )}
        </div>
    );
}

export default Blogs;