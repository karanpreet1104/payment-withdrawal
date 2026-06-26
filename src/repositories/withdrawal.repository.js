const Withdrawal = require("../models/Withdrawal");
const createWithdrawal = (data, session) =>
    Withdrawal.create([data], { session });
const findByReferenceId = (referenceId, session = null) =>
    Withdrawal.findOne({ referenceId }).session(session);
const updateWithdrawal = (id, update, session) =>
    Withdrawal.findByIdAndUpdate(id, update, {
        new: true,
        session,
    });
const getUserWithdrawals = (userId) =>
    Withdrawal.find({ userId }).sort({ createdAt: -1 });

module.exports = {
    createWithdrawal,
    findByReferenceId,
    updateWithdrawal,
    getUserWithdrawals,
};