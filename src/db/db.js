const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = process.env.DB_PATH || path.join(__dirname, "../../products.db");
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("SQLite connection error:", err.message);
        } else {
        console.log("Connected to SQLite at", dbPath);
        }
    }
);

module.exports = db;