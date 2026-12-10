const express = require("express");
const router = express.Router();
const db = require("../db");
const verifyAdmin = require("../middleware/authMiddleware");

// Get all categories
router.get("/", (req, res) => {
    const sql = "SELECT * FROM categories ORDER BY id DESC";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching categories",
                error: err.message
            });
        }

        res.status(200).json(result);
    });
});


// Add new category
router.post("/", verifyAdmin, (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    // Generate a new ID
    const generateId = "INSERT INTO id_generator () VALUES ()";

    db.query(generateId, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error generating category ID",
                error: err.message
            });
        }

        const newId = result.insertId;

        const sql = "INSERT INTO categories (id, name) VALUES (?, ?)";

        db.query(sql, [newId, name], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error adding category",
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Category added successfully",
                categoryId: newId
            });
        });
    });
});


// Update category
router.put("/:id", verifyAdmin, (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    const sql = "UPDATE categories SET name = ? WHERE id = ?";

    db.query(sql, [name, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error updating category",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category updated successfully"
        });
    });
});


// Delete category
router.delete("/:id", verifyAdmin, (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM categories WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting category",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category deleted successfully"
        });
    });
});

module.exports = router;