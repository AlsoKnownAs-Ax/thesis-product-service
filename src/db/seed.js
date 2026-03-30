const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "../../products.db"));

db.serialize(() => {
  db.run(
    `
    CREATE TABLE IF NOT EXISTS products
        (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL DEFAULT '',
            price REAL NOT NULL,
            stock INTEGER NOT NULL DEFAULT 0,
            currency TEXT NOT NULL DEFAULT 'USD'
        )
    `,
  );

  db.run("DELETE FROM products");

  const stmt = db.prepare(
    "INSERT INTO products (name, description, price, stock, currency)  VALUES (?, ?, ?, ?, ?)",
  );

  stmt.run("Laptop", "A powerful laptop", 1200, 10, "EUR");
  stmt.run("Phone", "A smartphone", 800, 20, "EUR");

  stmt.finalize();

  console.log("Database seed succesfully.")
});

db.close();
