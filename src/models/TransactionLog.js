const mongoose = require("mongoose");
const { TRANSACTION_TYPE, WITHDRAWAL_STATUS } = require("../utils/constants");
const transactionLogSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        walletId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Wallet",
            required: true,
            index: true,
        },
        withdrawalId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Withdrawal",
            default: null,
        },
        referenceId: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        transactionType: {
            type: String,
            enum: Object.values(TRANSACTION_TYPE),
            required: true,
        },
        amount: {
            type: mongoose.Schema.Types.Decimal128,
            required: true,
        },
        beforeBalance: {
            type: mongoose.Schema.Types.Decimal128,
            required: true,
        },
        afterBalance: {
            type: mongoose.Schema.Types.Decimal128,
            required: true,
        },
        status: {
            type: String,
            enum: Object.values(WITHDRAWAL_STATUS),
            required: true,
        },
    },
    {timestamps: true,versionKey: false,}
);

module.exports = mongoose.model("TransactionLog", transactionLogSchema);