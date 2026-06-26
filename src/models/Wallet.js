const mongoose = require("mongoose");
const { CURRENCY } = require("../utils/constants");
const walletSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
            index: true,
        },
        balance: {
            type: mongoose.Schema.Types.Decimal128,
            required: true,
            default: () => mongoose.Types.Decimal128.fromString("0.00"),
        },
        currency: {
            type: String,
            default: CURRENCY.INR,
            trim: true,
            uppercase: true,
        },
        isLocked: {type: Boolean, default: false,},
    },
    {timestamps: true, versionKey: false,}
);

module.exports = mongoose.model("Wallet", walletSchema);