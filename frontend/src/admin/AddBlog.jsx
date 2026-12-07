
import { useEffect, useState } from "react";
import { addBlog } from "../services/blogService";
import { getCategories } from "../services/categoryService";

function AddBlog() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(response.data);
            } catch (error) {
                console.log("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                title,
                content,
                category_id: categoryId
            };

            await addBlog(data);

            alert("Blog added successfully!");

            setTitle("");
            setContent("");
            setCategoryId("");
        } catch (error) {
            console.log("Error adding blog:", error);
            alert("Failed to add blog.");
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Add New Blog</h1>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
                <input
                    type="text"
                    placeholder="Enter blog title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border p-3 rounded"
                    required
                />

                <textarea
                    placeholder="Enter blog content"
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
                    Add Blog
                </button>
            </form>
        </div>
    );
}

export default AddBlog;