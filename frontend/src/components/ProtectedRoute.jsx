import { Navigate } from "react-router-dom";

/**
 * Decode a JWT payload and verify it is an unexpired admin token.
 */
function isValidAdminToken(token) {
    if (!token || token === "undefined" || token === "null") {
        return false;
    }

    try {
        const parts = token.split(".");
        if (parts.length !== 3) return false;

        // Convert base64url to standard base64 before decoding
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(base64));

        if (payload.role !== "admin") return false;
        if (payload.exp && payload.exp * 1000 <= Date.now()) return false;

        return true;
    } catch {
        return false;
    }
}

/**
 * Guards admin routes by checking for a valid, unexpired admin JWT in localStorage.
 */
function ProtectedRoute({ children }) {
    const token = localStorage.getItem("token");

    if (!isValidAdminToken(token)) {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        return <Navigate to="/admin/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
