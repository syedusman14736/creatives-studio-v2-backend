import Portfolio from "../models/Portfolio.js";

export const createPortfolio = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required.",
            });
        }

        const portfolio = await Portfolio.create({
            image: req.file.path,
            public_id: req.file.filename
        });

        res.status(201).json({
            success: true,
            portfolio,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};