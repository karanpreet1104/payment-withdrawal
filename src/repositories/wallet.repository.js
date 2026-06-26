const Wallet = require("../models/Wallet");
const createWallet = (data, session) =>
    Wallet.create([data], { session });
const findByUserId = (userId, session = null) =>
    Wallet.findOne({ userId }).session(session);
const updateWallet = (filter, update, session) =>
    Wallet.findOneAndUpdate(filter, update, {
        new: true,
        session,
    });

module.exports = {
    createWallet,
    findByUserId,
    updateWallet,
};