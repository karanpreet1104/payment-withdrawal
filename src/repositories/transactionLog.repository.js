const TransactionLog = require("../models/TransactionLog");
const createTransactionLog = (data, session) =>
    TransactionLog.create([data], { session });
const getTransactions = (userId) =>
    TransactionLog.find({ userId }).sort({ createdAt: -1 });
module.exports = {
    createTransactionLog,
    getTransactions,
};