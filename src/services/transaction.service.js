const transactionRepository = require("../repositories/transactionLog.repository");
const getTransactions = async (userId) => {
    return transactionRepository.getTransactions(userId);
};

module.exports = {
    getTransactions,
};