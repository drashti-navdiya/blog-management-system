function Navbar() {
    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white px-8 py-4">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
                <a href="#home" className="text-2xl font-bold text-gray-900">
                    BlogSpace
                </a>

                <div className="flex gap-6 text-gray-600">
                    <a href="#home" className="hover:text-indigo-600">
                        Home
                    </a>

                    <a href="#categories" className="hover:text-indigo-600">
                        Categories
                    </a>

                    <a href="#about" className="hover:text-indigo-600">
                        About
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;