import Portfolio from "../models/Portfolio.js";
import cloudinary from "../config/cloudinary.js";

export const deletePortfolio = async (req, res) => {
    try {
        const { id } = req.params;

        const portfolio = await Portfolio.findById(id);

        if (!portfolio) {
            return res.status(404).json({
                success: false,
                message: "portfolio not found.",
            });
        }

        // Delete image from Cloudinary
        await cloudinary.uploader.destroy(portfolio.public_id);

        // Delete document from MongoDB
        await Portfolio.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "portfolio deleted successfully.",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};