const verifyAdmin = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all blog posts
router.get("/", (req, res) => {
    const sql = `
        SELECT posts.*, categories.name AS category_name
        FROM posts
        LEFT JOIN categories ON posts.category_id = categories.id
        ORDER BY posts.id DESC
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching blog posts",
                error: err.message
            });
        }

        res.status(200).json(result);
    });
});

// Get single blog by ID
router.get("/:id", (req, res) => {
    const { id } = req.params;

    const sql = `
        SELECT posts.*, categories.name AS category_name
        FROM posts
        LEFT JOIN categories ON posts.category_id = categories.id
        WHERE posts.id = ?
    `;

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching blog",
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json(result[0]);
    });
});


// Add new blog post
router.post("/", verifyAdmin, (req, res) => {
    const { title, content, category_id } = req.body;

    if (!title || !content || !category_id) {
        return res.status(400).json({
            message: "Title, content and category are required"
        });
    }

    // Generate a new ID
    const generateId = "INSERT INTO id_generator () VALUES ()";

    db.query(generateId, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error generating blog ID",
                error: err.message
            });
        }

        const newId = result.insertId;

        const sql = `
            INSERT INTO posts (id, title, content, category_id)
            VALUES (?, ?, ?, ?)
        `;

        db.query(sql, [newId, title, content, category_id], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error adding blog post",
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Blog post added successfully",
                postId: newId
            });
        });
    });
});

// Update blog post
router.put("/:id", verifyAdmin, (req, res) => {
    const { id } = req.params;
    const { title, content, category_id } = req.body;

    if (!title || !content || !category_id) {
        return res.status(400).json({
            message: "Title, content and category are required"
        });
    }

    const sql = `
        UPDATE posts
        SET title = ?, content = ?, category_id = ?
        WHERE id = ?
    `;

    db.query(sql, [title, content, category_id, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error updating blog post",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Blog post not found"
            });
        }

        res.status(200).json({
            message: "Blog post updated successfully"
        });
    });
});

// Delete blog post
router.delete("/:id", verifyAdmin, (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM posts WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting blog post",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Blog post not found"
            });
        }

        res.status(200).json({
            message: "Blog post deleted successfully"
        });
    });
});

module.exports = router;