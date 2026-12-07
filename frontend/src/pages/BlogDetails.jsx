import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlogById } from "../services/blogService";

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const data = await getBlogById(id);
                setBlog(data);
            } catch (err) {
                setError("Failed to fetch blog details.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    if (loading) {
        return <p className="p-8 text-center">Loading blog...</p>;
    }

    if (error) {
        return <p className="p-8 text-center text-red-500">{error}</p>;
    }

    if (!blog) {
        return <p className="p-8 text-center">Blog not found.</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
                <h1 className="mb-4 text-3xl font-bold text-gray-800">
                    {blog.title}
                </h1>

                <p className="mb-4 text-sm text-purple-600">
                    Category: {blog.category_name || "Uncategorized"}
                </p>

                <p className="whitespace-pre-line leading-7 text-gray-600">
                    {blog.content}
                </p>
            </div>
        </div>
    );
}

export default BlogDetails;