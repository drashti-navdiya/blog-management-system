import { Link } from "react-router-dom";

/**
 * Simple shared blog form used by AddBlog and EditBlog.
 */
function BlogForm({
    title,
    setTitle,
    content,
    setContent,
    categoryId,
    setCategoryId,
    categories,
    submitting,
    submitLabel,
    submittingLabel,
    feedback,
    onSubmit
}) {
    return (
        <div className="max-w-2xl rounded-xl border border-gray-200 bg-white p-6 md:p-8">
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

            <form onSubmit={onSubmit} className="space-y-5">
                <div>
                    <label
                        htmlFor="blog-title"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                        Blog Title
                    </label>
                    <input
                        id="blog-title"
                        type="text"
                        placeholder="Enter blog title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="blog-category"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                        Category
                    </label>
                    <select
                        id="blog-category"
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="blog-content"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                        Content
                    </label>
                    <textarea
                        id="blog-content"
                        placeholder="Enter blog content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 p-3.5 text-sm leading-relaxed outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                        rows="8"
                        required
                    />
                </div>

                <div className="flex items-center gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="rounded-lg bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
                    >
                        {submitting ? submittingLabel : submitLabel}
                    </button>

                    <Link
                        to="/admin/blogs"
                        className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}

export default BlogForm;
