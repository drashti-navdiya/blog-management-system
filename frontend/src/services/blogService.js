import api from "./api";

// Get all blog posts
export const getBlogs = async () => {
    const response = await api.get("/blogs");
    return response.data;
};

// Get a single blog by ID
export const getBlogById = async (id) => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
};

// Add a new blog
export const addBlog = async (data) => {
    const response = await api.post("/blogs", data);
    return response.data;
};

// Update an existing blog
export const updateBlog = async (id, data) => {
    const response = await api.put(`/blogs/${id}`, data);
    return response.data;
};

// Delete a blog
export const deleteBlog = async (id) => {
    const response = await api.delete(`/blogs/${id}`);
    return response.data;
};