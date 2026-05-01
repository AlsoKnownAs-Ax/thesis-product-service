const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = process.env.DB_PATH || path.join(__dirname, "../../products.db");
const db = new sqlite3.Database(dbPath);

function closeDatabase(exitCode = 0) {
  db.close((closeErr) => {
    if (closeErr) {
      console.error("Failed to close database:", closeErr.message);
      process.exitCode = 1;
      return;
    }

    if (exitCode !== 0) {
      process.exitCode = exitCode;
    }
  });
}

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
    (err) => {
      if (err) {
        console.error("Failed to create products table:", err.message);
        closeDatabase(1);
      }
    },
  );

  db.run("DELETE FROM products", (err) => {
    if (err) {
      console.error("Failed to clear products table:", err.message);
      closeDatabase(1);
    }
  });

  db.run(
    "DELETE FROM sqlite_sequence WHERE name = ?",
    ["products"],
    (err) => {
      if (err) {
        console.error("Failed to reset products sequence:", err.message);
        closeDatabase(1);
      }
    },
  );

  const stmt = db.prepare(
    "INSERT INTO products (name, description, price, stock, currency)  VALUES (?, ?, ?, ?, ?)",
  );

  stmt.run("Laptop", "A powerful laptop", 1200, 10, "EUR");
  stmt.run("Phone", "A smartphone", 800, 20, "EUR");

  stmt.finalize();

  db.all(
    "SELECT id, name, price, stock, currency FROM products ORDER BY id",
    [],
    (err, rows) => {
      if (err) {
        console.error("Seed verification query failed:", err.message);
        closeDatabase(1);
        return;
      }

      console.log(`Database seeded successfully with ${rows.length} products.`);
      console.log(rows);
      closeDatabase(0);
    },
  );
});
