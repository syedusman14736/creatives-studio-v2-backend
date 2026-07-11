import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        image: String,
        public_id: String
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model("Product", productSchema);

export default Product;