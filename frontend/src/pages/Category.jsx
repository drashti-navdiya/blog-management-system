import { useState, useEffect } from "react";
import { getCategories } from "../services/categoryService";

function Category() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-5xl">
                {/* Page Heading */}
                <h1 id="categories" className="mb-2 text-3xl font-bold text-gray-800">
                    Blog Categories
                </h1>

                <p className="mb-8 text-gray-500">
                    Explore different topics from our blog.
                </p>

                {/* Category List */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                        >
                            <h2 className="text-lg font-semibold text-gray-800">
                                {category.name}
                            </h2>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Category;