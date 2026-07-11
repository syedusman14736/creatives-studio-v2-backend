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

const Portfolio = mongoose.model("Portfolio", productSchema);

export default Portfolio;