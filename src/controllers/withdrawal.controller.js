const withdrawalService = require("../services/withdrawal.service");
const withdraw = async (req, res, next) => {
    try {
        const result = await withdrawalService.withdraw({
            userId: req.body.userId,
            amount: Number(req.body.amount),
            destination: req.body.destination,
            idempotencyKey: req.headers["idempotency-key"],
        });
        res.json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {withdraw,};