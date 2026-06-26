const transactionService = require("../services/transaction.service");
const getTransactions = async (req, res, next) => {
    try {
        const transactions = await transactionService.getTransactions(req.params.userId);
        res.json({
            success: true,
            data: transactions,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTransactions,
};