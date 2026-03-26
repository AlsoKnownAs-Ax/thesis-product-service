const { grpc, productProto } = require("./utils/grpcLoader");
const productService = require("./services/productService");

function main(){
    const server = new grpc.Server();

    server.addService(productProto.ProductService.service, {
        GetProductById: productService.GetProductById,
        ListProducts: productService.ListProducts,
        CheckAvailability: productService.CheckAvailability
    })

    const PORT = "0.0.0.0:50051";

  server.bindAsync(PORT, grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) {
      console.error("Server binding error:", err);
      return;
    }

    console.log(`Product Service running on ${PORT}`);
  });
}

main()