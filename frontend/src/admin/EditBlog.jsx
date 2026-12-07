import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import BlogForm from "./BlogForm";
import { getBlogById, updateBlog } from "../services/blogService";
import { getCategories } from "../services/categoryService";

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [blog, categoriesResponse] = await Promise.all([
                    getBlogById(id),
                    getCategories()
                ]);

                setTitle(blog.title || "");
                setContent(blog.content || "");
                setCategoryId(blog.category_id ? String(blog.category_id) : "");
                setCategories(
                    Array.isArray(categoriesResponse.data)
                        ? categoriesResponse.data
                        : []
                );
            } catch (error) {
                console.error("Error fetching blog:", error);
                setFeedback({
                    type: "error",
                    message: "Failed to load blog."
                });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFeedback(null);

        try {
            setSubmitting(true);
            await updateBlog(id, {
                title,
                content,
                category_id: categoryId
            });

            navigate("/admin/blogs");
        } catch (error) {
            console.error("Error updating blog:", error);
            setFeedback({
                type: "error",
                message:
                    error.response?.data?.message || "Failed to update blog."
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <AdminLayout title="Edit Blog" subtitle="Update existing blog post">
            {loading ? (
                <p className="text-sm text-gray-500">Loading blog...</p>
            ) : (
                <BlogForm
                    title={title}
                    setTitle={setTitle}
                    content={content}
                    setContent={setContent}
                    categoryId={categoryId}
                    setCategoryId={setCategoryId}
                    categories={categories}
                    submitting={submitting}
                    submitLabel="Update Blog"
                    submittingLabel="Updating..."
                    feedback={feedback}
                    onSubmit={handleSubmit}
                />
            )}
        </AdminLayout>
    );
}

export default EditBlog;
