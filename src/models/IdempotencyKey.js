const mongoose = require("mongoose");
const idempotencyKeySchema = new mongoose.Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        endpoint: {
            type: String,
            required: true,
        },
        response: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },
        statusCode: {
            type: Number,
            default: null,
        },
    },
    {timestamps: true, versionKey: false,}
);

module.exports = mongoose.model("IdempotencyKey", idempotencyKeySchema);