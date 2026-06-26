const walletRepository = require("../repositories/wallet.repository");
const getWallet = async (userId) => {
    return walletRepository.findByUserId(userId);
};

module.exports = {
    getWallet,
};