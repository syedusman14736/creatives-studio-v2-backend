import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import validateRoutes from "./routes/validateRoutes.js";
import fetchProductRoutes from "./routes/fetchProductRoutes.js";
import fetchPortfolioRoutes from "./routes/fetchPortfolioRoutes.js";
import deleteProductRoutes from "./routes/deleteProductRoutes.js"
import deletePortfolioRoutes from "./routes/deletePortfolioRoutes.js"
import dns from "dns";

dotenv.config();
const app = express();
dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use('/api/validate', validateRoutes);
app.use('/api/products', deleteProductRoutes);
app.use('/api/portfolios', deletePortfolioRoutes);
app.use("/api/", productRoutes);
app.use('/api/', fetchProductRoutes);
app.use('/api/', fetchPortfolioRoutes);
app.use('/api/', portfolioRoutes);


mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });

app.listen(process.env.PORT || 5000, () => {
    console.log("Server Running");
});