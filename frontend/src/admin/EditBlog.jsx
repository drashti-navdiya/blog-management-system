
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBlogById, updateBlog } from "../services/blogService";
import { getCategories } from "../services/categoryService";

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const blog = await getBlogById(id);
                setTitle(blog.title);
                setContent(blog.content);
                setCategoryId(String(blog.category_id));

                const response = await getCategories();
                setCategories(response.data);
            } catch (error) {
                console.log("Error fetching blog:", error);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateBlog(id, {
                title,
                content,
                category_id: categoryId
            });

            alert("Blog updated successfully!");
            navigate("/admin/blogs");
        } catch (error) {
            console.log("Error updating blog:", error);
            alert("Failed to update blog.");
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Edit Blog</h1>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border p-3 rounded"
                    required
                />

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full border p-3 rounded"
                    rows="6"
                    required
                />

                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full border p-3 rounded"
                    required
                >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                <button
                    type="submit"
                    className="bg-purple-600 text-white px-6 py-2 rounded"
                >
                    Update Blog
                </button>
            </form>
        </div>
    );
}

export default EditBlog;
