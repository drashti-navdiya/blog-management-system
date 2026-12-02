const express = require("express");
const router = express.Router();
const db = require("../db");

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
router.post("/", (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    const sql = "INSERT INTO categories (name) VALUES (?)";

    db.query(sql, [name], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error adding category",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Category added successfully",
            categoryId: result.insertId
        });
    });
});

// Delete category
router.delete("/:id", (req, res) => {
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