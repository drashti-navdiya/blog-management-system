import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import BlogForm from "./BlogForm";
import { addBlog } from "../services/blogService";
import { getCategories } from "../services/categoryService";

function AddBlog() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(Array.isArray(response.data) ? response.data : []);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFeedback(null);

        try {
            setSubmitting(true);
            await addBlog({
                title,
                content,
                category_id: categoryId
            });

            setFeedback({
                type: "success",
                message: "Blog added successfully!"
            });
            setTitle("");
            setContent("");
            setCategoryId("");
        } catch (error) {
            console.error("Error adding blog:", error);
            setFeedback({
                type: "error",
                message:
                    error.response?.data?.message || "Failed to add blog."
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AdminLayout title="Add New Blog" subtitle="Create a new blog post">
            <BlogForm
                title={title}
                setTitle={setTitle}
                content={content}
                setContent={setContent}
                categoryId={categoryId}
                setCategoryId={setCategoryId}
                categories={categories}
                submitting={submitting}
                submitLabel="Add Blog"
                submittingLabel="Adding..."
                feedback={feedback}
                onSubmit={handleSubmit}
            />
        </AdminLayout>
    );
}

export default AddBlog;
