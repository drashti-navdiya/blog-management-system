import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminBlogs from "./admin/AdminBlogs";
import AddBlog from "./admin/AddBlog";
import EditBlog from "./admin/EditBlog";
import AdminCategories from "./admin/AdminCategories";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/blogs/:id" element={<BlogDetails />} />

            {/* Admin Auth */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected Admin Routes */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/blogs"
                element={
                    <ProtectedRoute>
                        <AdminBlogs />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/add-blog"
                element={
                    <ProtectedRoute>
                        <AddBlog />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/edit-blog/:id"
                element={
                    <ProtectedRoute>
                        <EditBlog />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/categories"
                element={
                    <ProtectedRoute>
                        <AdminCategories />
                    </ProtectedRoute>
                }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;
