import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleSectionClick = (sectionId) => {
        setMenuOpen(false);

        if (location.pathname !== "/") {
            navigate("/");
            setTimeout(() => {
                document
                    .getElementById(sectionId)
                    ?.scrollIntoView({ behavior: "smooth" });
            }, 80);
            return;
        }

        document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: "smooth" });
    };

    const navLinks = [
        { label: "Home", id: "home" },
        { label: "Categories", id: "categories" },
        { label: "Blogs", id: "articles" },
        { label: "About", id: "about" }
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white px-6 py-4 md:px-8">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
                <Link
                    to="/"
                    className="text-2xl font-bold text-gray-900"
                    onClick={() => setMenuOpen(false)}
                >
                    Blog<span className="text-purple-600">Space</span>
                </Link>

                <div className="hidden items-center gap-6 text-sm font-medium text-gray-600 md:flex">
                    {navLinks.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSectionClick(item.id)}
                            className="transition hover:text-purple-600"
                        >
                            {item.label}
                        </button>
                    ))}

                    <Link
                        to="/admin/login"
                        className="rounded-lg bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700"
                    >
                        Admin
                    </Link>
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="rounded-lg border border-gray-200 p-2 text-gray-700 md:hidden"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {menuOpen && (
                <div className="mt-3 flex flex-col gap-2 border-t border-gray-100 pt-3 md:hidden">
                    {navLinks.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSectionClick(item.id)}
                            className="rounded-lg px-2 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            {item.label}
                        </button>
                    ))}
                    <Link
                        to="/admin/login"
                        onClick={() => setMenuOpen(false)}
                        className="rounded-lg bg-purple-600 px-4 py-2 text-center text-sm font-medium text-white"
                    >
                        Admin
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
