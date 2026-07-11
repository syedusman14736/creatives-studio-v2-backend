export const validateToken = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: "Token is valid.",
            admin: {
                id: req.user.id,
                email: req.user.email,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};