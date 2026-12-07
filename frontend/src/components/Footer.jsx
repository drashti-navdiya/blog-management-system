import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white px-6 py-6 md:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-gray-500 sm:flex-row">
                <p>© {new Date().getFullYear()} BlogSpace. All rights reserved.</p>
                <div className="flex items-center gap-5">
                    <Link to="/" className="hover:text-purple-600">
                        Home
                    </Link>
                    <Link to="/admin/login" className="hover:text-purple-600">
                        Admin Login
                    </Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
