import { useEffect, useState } from "react";
import { getCategories } from "../services/categoryService";

function Category({ selectedCategory, setSelectedCategory }) {
    const [categories, setCategories] = useState([]);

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

    return (
        <section id="categories" className="bg-gray-100 px-6 py-10 md:px-8">
            <div className="mx-auto max-w-6xl">
                <h2 className="mb-2 text-2xl font-bold text-gray-900 md:text-3xl">
                    Blog Categories
                </h2>

                <p className="mb-6 text-sm text-gray-600">
                    Explore different topics from our blog.
                </p>

                <div className="flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={() => setSelectedCategory("All")}
                        className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                            selectedCategory === "All"
                                ? "bg-purple-600 text-white"
                                : "border border-gray-200 bg-white text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                        }`}
                    >
                        All
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            onClick={() => setSelectedCategory(category.name)}
                            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                                selectedCategory === category.name
                                    ? "bg-purple-600 text-white"
                                    : "border border-gray-200 bg-white text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                            }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Category;
