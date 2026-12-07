import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { getBlogs } from "../services/blogService";

function Blogs({
    selectedCategory = "All",
    searchQuery = "",
    setSearchQuery,
    onResetFilters
}) {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getBlogs();
                setBlogs(Array.isArray(data) ? data : []);
            } catch (err) {
                setError("Failed to fetch blogs");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredBlogs = blogs.filter((blog) => {
        const matchesCategory =
            selectedCategory === "All" ||
            blog.category_name === selectedCategory;
        const matchesQuery =
            !normalizedQuery ||
            blog.title?.toLowerCase().includes(normalizedQuery) ||
            blog.content?.toLowerCase().includes(normalizedQuery) ||
            blog.category_name?.toLowerCase().includes(normalizedQuery);
        return matchesCategory && matchesQuery;
    });

    if (loading) {
        return (
            <section id="articles" className="mx-auto max-w-6xl px-6 py-12 md:px-8">
                <p className="text-center text-sm text-gray-500">
                    Loading blogs...
                </p>
            </section>
        );
    }

    if (error) {
        return (
            <section id="articles" className="mx-auto max-w-6xl px-6 py-12 md:px-8">
                <p className="text-center text-sm text-red-500">{error}</p>
            </section>
        );
    }

    return (
        <section id="articles" className="mx-auto max-w-6xl px-6 py-12 md:px-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
                        {selectedCategory === "All"
                            ? "Latest Blogs"
                            : `${selectedCategory} Blogs`}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        {filteredBlogs.length}{" "}
                        {filteredBlogs.length === 1 ? "post" : "posts"} found
                    </p>
                </div>

                {setSearchQuery && (
                    <div className="relative w-full sm:w-72">
                        <Search
                            size={16}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search blogs..."
                            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-purple-600"
                        />
                    </div>
                )}
            </div>

            {filteredBlogs.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                    <p className="text-sm text-gray-600">
                        No blogs available matching your filter.
                    </p>
                    {(selectedCategory !== "All" || searchQuery) &&
                        onResetFilters && (
                            <button
                                type="button"
                                onClick={onResetFilters}
                                className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
                            >
                                Reset Filter
                            </button>
                        )}
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredBlogs.map((blog) => (
                        <article
                            key={blog.id}
                            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md"
                        >
                            <div>
                                <span className="inline-block rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                                    {blog.category_name || "Uncategorized"}
                                </span>

                                <h3 className="mt-3 text-xl font-semibold text-gray-900">
                                    {blog.title}
                                </h3>

                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    {blog.content.length > 120
                                        ? blog.content.substring(0, 120) + "..."
                                        : blog.content}
                                </p>
                            </div>

                            <Link
                                to={`/blogs/${blog.id}`}
                                className="mt-5 inline-block text-sm font-semibold text-purple-600 hover:underline"
                            >
                                Read More →
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Blogs;
