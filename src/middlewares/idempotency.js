module.exports = (req, res, next) => {
    const key = req.headers["idempotency-key"];
    if (!key) {
        return res.status(400).json({
            success: false,
            message: "Idempotency-Key header is required.",
        });
    }
    next();
};