import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Category from "../pages/Category";
import Blogs from "../pages/Blogs";
import About from "../components/About";
import Footer from "../components/Footer";

function Home() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className="flex min-h-screen flex-col bg-gray-50">
            <Navbar />
            <main className="flex-1">
                <Hero />
                <Category
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />
                <Blogs
                    selectedCategory={selectedCategory}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    onResetFilters={() => {
                        setSelectedCategory("All");
                        setSearchQuery("");
                    }}
                />
                <About />
            </main>
            <Footer />
        </div>
    );
}

export default Home;
