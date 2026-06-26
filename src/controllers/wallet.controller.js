const walletService = require("../services/wallet.service");
const getWallet = async (req, res, next) => {
    try {
        const wallet = await walletService.getWallet(
            req.params.userId
        );
        res.json({
            success: true,
            data: wallet,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {getWallet,};