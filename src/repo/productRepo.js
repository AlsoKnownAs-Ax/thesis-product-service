const db = require("../db/db");

function getById(productId) {
  return new Promise((resolve, reject) => {
    db.get(
      "SELECT id, name, description, price, stock, currency FROM products WHERE id = ?",
      [productId],
      (err, row) => (err ? reject(err) : resolve(row || null)),
    );
  });
}

function listAll() {
  return new Promise((resolve, reject) => {
    db.all(
      "SELECT id, name, description, price, stock, currency FROM products",
      [],
      (err, rows) => (err ? reject(err) : resolve(rows)),
    );
  });
}

module.exports = {
  getById,
  listAll,
};
