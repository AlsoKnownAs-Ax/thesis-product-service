// We are mocking the DB for now
// TODO: Use SQLite for local DB
const products = [
  {
    id: "1",
    name: "Laptop",
    description: "A powerful laptop",
    price: 1200,
    stock: 10,
    currency: "USD",
  },
  {
    id: "2",
    name: "Phone",
    description: "A smartphone",
    price: 800,
    stock: 20,
    currency: "USD",
  },
];

function GetProductById(call, callback){
    const { product_id } = call.request;

    const product = products.find((product) => product.id === product_id)

    if(!product){
        return callback({
            code: 404, //TODO: Search if utilizing HTTP codes is the right approach
            message: "Product not found"
        })

        callback(null, {product});
    }
}

function ListProducts(call, callback){
    callback(null, { products })
}

function CheckAvailability(call, callback){
    const { product_id, requested_quantity } = call.request;

    const product = products.find((product) => product.id === product_id);

    if(!product){
        return callback({
            code: 404,
            message: "Product not found",
        })
    }

    const is_available = product.stock >= requested_quantity

    callback(null, {
        product_id,
        is_available,
        available_quantity: product.stock
    })
}

module.exports = {
    GetProductById,
    ListProducts,
    CheckAvailability
}