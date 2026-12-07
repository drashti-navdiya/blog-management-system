require("dotenv").config();

const bcrypt = require("bcryptjs");
const db = require("./db");

const name = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

async function createAdmin() {
    try {
        if (!name || !email || !password) {
            throw new Error("Admin credentials are missing in .env");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
            "INSERT INTO admins (name, email, password) VALUES (?, ?, ?)",
            [name, email, hashedPassword],
            (err, result) => {
                if (err) {
                    console.log("Error creating admin:", err.message);
                } else {
                    console.log("Admin account created successfully!");
                }

                db.end();
            }
        );
    } catch (error) {
        console.log("Error:", error.message);
        db.end();
    }
}

createAdmin();