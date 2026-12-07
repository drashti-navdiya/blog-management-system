import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getBlogById } from "../services/blogService";
import { formatBlogDate, getReadingTime } from "../utils/blogUtils";

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);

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

    const { minutes } = getReadingTime(blog?.content || "");
    const formattedDate = formatBlogDate(blog?.created_at);

    return (
        <div className="flex min-h-screen flex-col bg-gray-50">
            <Navbar />

            <main className="flex-1 px-6 py-10 md:px-8">
                <div className="mx-auto max-w-3xl">
                    <Link
                        to="/"
                        className="mb-6 inline-block text-sm font-medium text-purple-600 hover:underline"
                    >
                        ← Back to Blogs
                    </Link>

                    {loading ? (
                        <p className="py-10 text-center text-sm text-gray-500">
                            Loading blog...
                        </p>
                    ) : error ? (
                        <p className="py-10 text-center text-sm text-red-500">
                            {error}
                        </p>
                    ) : !blog ? (
                        <p className="py-10 text-center text-sm text-gray-500">
                            Blog not found.
                        </p>
                    ) : (
                        <article className="rounded-xl border border-gray-200 bg-white p-6 md:p-10">
                            <span className="inline-block rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                                {blog.category_name || "Uncategorized"}
                            </span>

                            <h1 className="mt-4 text-3xl font-bold text-gray-900">
                                {blog.title}
                            </h1>

                            <p className="mt-2 text-xs text-gray-500">
                                {formattedDate ? `${formattedDate} · ` : ""}
                                {minutes} min read
                            </p>

                            <div className="mt-6 border-t border-gray-100 pt-6">
                                <p className="whitespace-pre-line leading-7 text-gray-700">
                                    {blog.content}
                                </p>
                            </div>
                        </article>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default BlogDetails;
