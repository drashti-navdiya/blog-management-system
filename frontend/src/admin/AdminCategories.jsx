import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import ConfirmModal from "../components/ConfirmModal";
import {
    addCategory,
    deleteCategory,
    getCategories,
    updateCategory
} from "../services/categoryService";

function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState("");
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const refreshCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    useEffect(() => {
        let active = true;

        const loadCategories = async () => {
            try {
                const response = await getCategories();
                if (active) {
                    setCategories(
                        Array.isArray(response.data) ? response.data : []
                    );
                }
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadCategories();
        return () => {
            active = false;
        };
    }, []);

    const handleAddCategory = async (e) => {
        e.preventDefault();
        const trimmed = newCategory.trim();

        if (!trimmed) {
            setFeedback({
                type: "error",
                message: "Please enter a category name."
            });
            return;
        }

        try {
            setAdding(true);
            await addCategory({ name: trimmed });
            setNewCategory("");
            setFeedback({
                type: "success",
                message: "Category added successfully."
            });
            await refreshCategories();
        } catch (error) {
            console.error("Error adding category:", error);
            setFeedback({
                type: "error",
                message: "Failed to add category."
            });
        } finally {
            setAdding(false);
        }
    };

    const handleUpdateCategory = async (id) => {
        const trimmed = editName.trim();
        if (!trimmed) {
            setFeedback({
                type: "error",
                message: "Please enter a category name."
            });
            return;
        }

        try {
            setSavingEdit(true);
            await updateCategory(id, { name: trimmed });
            setEditId(null);
            setEditName("");
            setFeedback({
                type: "success",
                message: "Category updated successfully."
            });
            await refreshCategories();
        } catch (error) {
            console.error("Error updating category:", error);
            setFeedback({
                type: "error",
                message: "Failed to update category."
            });
        } finally {
            setSavingEdit(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!categoryToDelete) return;

        try {
            setDeleting(true);
            await deleteCategory(categoryToDelete.id);
            setCategories((prev) =>
                prev.filter((cat) => cat.id !== categoryToDelete.id)
            );
            setFeedback({
                type: "success",
                message: "Category deleted successfully."
            });
            setCategoryToDelete(null);
        } catch (error) {
            console.error("Error deleting category:", error);
            setFeedback({
                type: "error",
                message: "Failed to delete category."
            });
        } finally {
            setDeleting(false);
        }
    };

    return (
        <AdminLayout
            title="Manage Categories"
            subtitle="Add, edit and delete blog categories"
        >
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

            <form
                onSubmit={handleAddCategory}
                className="mb-6 flex flex-wrap gap-3 rounded-xl border border-gray-200 bg-white p-4"
            >
                <input
                    type="text"
                    placeholder="Enter category name"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="min-w-[220px] flex-1 rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-purple-600"
                />

                <button
                    type="submit"
                    disabled={adding}
                    className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-purple-700 disabled:opacity-50"
                >
                    {adding ? "Adding..." : "Add Category"}
                </button>
            </form>

            {loading ? (
                <p className="text-sm text-gray-500">Loading categories...</p>
            ) : categories.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
                    No categories available.
                </div>
            ) : (
                <div className="space-y-3">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="rounded-xl border border-gray-200 bg-white p-4"
                        >
                            {editId === category.id ? (
                                <div className="flex flex-wrap items-center gap-3">
                                    <input
                                        type="text"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-purple-600"
                                        autoFocus
                                    />
                                    <button
                                        type="button"
                                        disabled={savingEdit}
                                        onClick={() =>
                                            handleUpdateCategory(category.id)
                                        }
                                        className="rounded-lg bg-green-600 px-4 py-2 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50"
                                    >
                                        Save
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setEditId(null)}
                                        className="rounded-lg bg-gray-500 px-4 py-2 text-xs font-medium text-white hover:bg-gray-600"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center justify-between gap-3">
                                    <h2 className="text-base font-semibold text-gray-800">
                                        {category.name}
                                    </h2>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditId(category.id);
                                                setEditName(category.name);
                                            }}
                                            className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-amber-600"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setCategoryToDelete(category)
                                            }
                                            className="rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-700"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <ConfirmModal
                open={Boolean(categoryToDelete)}
                title="Delete Category"
                message={
                    categoryToDelete
                        ? `Are you sure you want to delete "${categoryToDelete.name}"?`
                        : ""
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
                onCancel={() => !deleting && setCategoryToDelete(null)}
            />
        </AdminLayout>
    );
}

export default AdminCategories;
