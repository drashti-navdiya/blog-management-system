import { useEffect, useState } from "react";
import {
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory
} from "../services/categoryService";

function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState("");
    const [loading, setLoading] = useState(true);
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
        } catch (error) {
            console.log("Error fetching categories:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAddCategory = async (e) => {
        e.preventDefault();

        if (!newCategory.trim()) {
            alert("Please enter a category name.");
            return;
        }

        try {
            await addCategory({ name: newCategory });
            alert("Category added successfully!");
            setNewCategory("");
            fetchCategories();
        } catch (error) {
            console.log("Error adding category:", error);
            alert("Failed to add category.");
        }
    };

    const handleUpdateCategory = async (id) => {
        if (!editName.trim()) {
            alert("Please enter a category name.");
            return;
        }
    
        try {
            await updateCategory(id, { name: editName });
            alert("Category updated successfully!");
    
            setEditId(null);
            setEditName("");
            fetchCategories();
        } catch (error) {
            console.log("Error updating category:", error);
            alert("Failed to update category.");
        }
    };

    const handleDeleteCategory = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );
    
        if (!confirmDelete) return;
    
        try {
            await deleteCategory(id);
    
            setCategories((previousCategories) =>
                previousCategories.filter(
                    (category) => category.id !== id
                )
            );
    
            alert("Category deleted successfully!");
        } catch (error) {
            console.log("Error deleting category:", error);
            alert("Failed to delete category.");
        }
    };

    if (loading) {
        return <p className="p-6">Loading categories...</p>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">
                Manage Categories
            </h1>

            <form onSubmit={handleAddCategory} className="mb-8 flex gap-3">
                <input
                    type="text"
                    placeholder="Enter category name"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="border p-2 rounded w-72"
                />

                <button
                    type="submit"
                    className="bg-purple-600 text-white px-5 py-2 rounded"
                >
                    Add Category
                </button>
            </form>

            {categories.length === 0 ? (
                <p>No categories available.</p>
            ) : (
                <div className="space-y-4">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="border rounded-lg p-4"
                        >
            {editId === category.id ? (
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="border p-2 rounded"
                    />

                    <button
                        onClick={() => handleUpdateCategory(category.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Save
                    </button>

                    <button
                        onClick={() => setEditId(null)}
                        className="bg-gray-500 text-white px-4 py-2 rounded"
                    >
                        Cancel
                    </button>
                </div>
            ) : (
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                        {category.name}
                    </h2>

                    <button
                        onClick={() => {
                            setEditId(category.id);
                            setEditName(category.name);
                        }}
                        className="bg-yellow-500 text-white px-4 py-2 rounded"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                        Delete
                    </button>
                </div>
            )}                        
            </div>
        ))}
    </div>
    )}
    </div>
    );
}

export default AdminCategories;