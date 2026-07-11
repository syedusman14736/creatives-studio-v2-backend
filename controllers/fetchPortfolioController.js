import Portfolio from "../models/Portfolio.js";
export const getPortfolios = async (req, res) => {
    try {
        const portfolios = await Portfolio.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: portfolios,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};