const path = require("path")
const protoLoader = require("@grpc/proto-loader")
const grpc = require("@grpc/grpc-js")

const PROTO_PATH = path.join(__dirname, "../../proto/v1/product.proto")

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
})

const productProto = grpc.loadPackageDefinition(packageDefinition).thesis.product.v1;

module.exports = {
    grpc,
    productProto
}