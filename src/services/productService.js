const { grpc } = require("../utils/grpcLoader");
const productRepository = require("../repo/productRepo");

// I could have used a validation library like zod, but for simplicty I will do this
function mapRowToProduct(row) {
  return {
    id: String(row.id),
    name: row.name,
    description: row.description || "",
    price: row.price,
    stock: row.stock,
    currency: row.currency || "USD",
  };
}
async function GetProductById(call, callback) {
  try {
    const { product_id } = call.request;
    const row = await productRepository.getById(product_id);

    if (!row) {
      return callback({
        code: grpc.status.NOT_FOUND,
        message: "Product not found",
      });
    }

    callback(null, { product: mapRowToProduct(row) });
  } catch (err) {
    callback({
      code: grpc.status.INTERNAL,
      message: "Failed to get product",
    });
  }
}

async function ListProducts(call, callback) {
  try {
    const rows = await productRepository.listAll();
    callback(null, { products: rows.map(mapRowToProduct) });
  } catch (err) {
    callback({
      code: grpc.status.INTERNAL,
      message: "Failed to list products",
    });
  }
}

async function CheckAvailability(call, callback) {
  try {
    const { product_id, requested_quantity } = call.request;
    const row = await productRepository.getById(product_id);

    if (!row) {
      return callback({
        code: grpc.status.NOT_FOUND,
        message: "Product not found",
      });
    }

    const is_available = row.stock >= requested_quantity;

    callback(null, {
      product_id: String(row.id),
      is_available,
      available_quantity: row.stock,
    });
  } catch (err) {
    callback({
      code: grpc.status.INTERNAL,
      message: "Failed to check availability",
    });
  }
}

module.exports = {
  GetProductById,
  ListProducts,
  CheckAvailability,
};
