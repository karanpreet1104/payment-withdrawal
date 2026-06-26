const mongoose = require("mongoose");
const { WITHDRAWAL_STATUS } = require("../utils/constants");
const withdrawalSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        amount: {
            type: mongoose.Schema.Types.Decimal128,
            required: true,
        },
        destination: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            enum: Object.values(WITHDRAWAL_STATUS),
            default: WITHDRAWAL_STATUS.PENDING,
            index: true,
        },
        referenceId: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        failureReason: {
            type: String,
            default: null,
        },
    },
    {timestamps: true, versionKey: false,}
);

module.exports = mongoose.model("Withdrawal", withdrawalSchema);