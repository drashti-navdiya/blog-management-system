import api from "./api";

// Get all categories
export const getCategories = () => {
    return api.get("/categories");
};

// Add category
export const addCategory = (data) => {
    return api.post("/categories", data);
};

// Update category
export const updateCategory = (id, data) => {
    return api.put(`/categories/${id}`, data);
};

// Delete category
export const deleteCategory = (id) => {
    return api.delete(`/categories/${id}`);
};