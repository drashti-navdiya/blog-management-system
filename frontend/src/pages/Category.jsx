import { useState, useEffect } from "react";
import { getCategories } from "../services/categoryService";

function Category({ selectedCategory, setSelectedCategory }) {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(response.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);

    return (
        <div id="categories" className="bg-gray-100 px-8 py-10">
            <div className="mx-auto max-w-5xl">

                <h1 className="mb-2 text-3xl font-bold text-gray-800">
                    Blog Categories
                </h1>

                <p className="mb-6 text-gray-500">
                    Explore different topics from our blog.
                </p>

                <div className="flex flex-wrap gap-3">

                    <button
                        onClick={() => setSelectedCategory("All")}
                        className={`rounded-full px-6 py-2 font-semibold transition ${
                            selectedCategory === "All"
                                ? "bg-purple-600 text-white"
                                : "bg-white text-gray-700 hover:bg-purple-100"
                        }`}
                    >
                        All
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.name)}
                            className={`rounded-full px-6 py-2 font-semibold transition ${
                                selectedCategory === category.name
                                    ? "bg-purple-600 text-white"
                                    : "bg-white text-gray-700 hover:bg-purple-100"
                            }`}
                        >
                            {category.name}
                        </button>
                    ))}

                </div>
            </div>
        </div>
    );
}

export default Category;