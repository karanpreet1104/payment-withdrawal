const mongoose = require("mongoose");
const User = require("../models/User");
const {
    USER_STATUS,
    WITHDRAWAL_STATUS,
    TRANSACTION_TYPE,
} = require("../utils/constants");
const userRepository = require("../repositories/user.repository");
const walletRepository = require("../repositories/wallet.repository");
const withdrawalRepository = require("../repositories/withdrawal.repository");
const transactionRepository = require("../repositories/transactionLog.repository");
const idempotencyRepository = require("../repositories/idempotency.repository");
const generateReference = require("../utils/generateReference");
const ApiError = require("../utils/ApiError");

const withdraw = async ({
    userId,
    amount,
    destination,
    idempotencyKey,
}) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        // Step 1 - Check duplicate request

        const existingRequest =
            await idempotencyRepository.findKey(
                idempotencyKey,
                session
            );
        if (existingRequest) {
            await session.abortTransaction();
            session.endSession();
            return existingRequest.response;
        }

        // Step 2 - Validate User

        const user = await userRepository.findById(userId, session);
        if (!user) {
            throw new ApiError(404, "User not found");
        }
        if (user.status !== USER_STATUS.ACTIVE) {
            throw new ApiError(403, "User is blocked");
        }

        // Step 3 - Validate Wallet

        const wallet = await walletRepository.findByUserId(userId, session);
        if (!wallet) {
            throw new ApiError(404, "Wallet not found");
        }
        if (wallet.isLocked) {
            throw new ApiError(403, "Wallet is locked");
        }

        // Step 4 - Validate Balance

        const currentBalance = Number(wallet.balance.toString());
        if (amount <= 0) {
            throw new ApiError(400, "Invalid withdrawal amount");
        }
        if (currentBalance < amount) {
            throw new ApiError(400, "Insufficient balance");
        }

        // Step 5 - Generate Reference Number

        const referenceId = generateReference();

        // Step 6 - Deduct Wallet Balance

        const updatedWallet = await walletRepository.updateWallet(
            {
                _id: wallet._id,
                balance: wallet.balance,
            },
            {
                $set: {
                    balance: mongoose.Types.Decimal128.fromString(
                        (currentBalance - amount).toFixed(2)
                    ),
                },
            },
            session
        );
        if (!updatedWallet) {
            throw new ApiError(
                409,
                "Wallet balance changed. Please retry the transaction."
            );
        }

        // Step 7 - Create Withdrawal Record

        const [withdrawal] =
            await withdrawalRepository.createWithdrawal(
                {
                    userId,
                    amount: mongoose.Types.Decimal128.fromString(amount.toFixed(2)),
                    destination,
                    status: WITHDRAWAL_STATUS.SUCCESS,
                    referenceId,
                },
                session
            );

        // Step 8 - Create Transaction Log

        await transactionRepository.createTransactionLog(
            {
                userId,
                walletId: wallet._id,
                withdrawalId: withdrawal._id,
                referenceId,
                transactionType: TRANSACTION_TYPE.WITHDRAWAL,
                amount: mongoose.Types.Decimal128.fromString(amount.toFixed(2)),
                beforeBalance: mongoose.Types.Decimal128.fromString(currentBalance.toFixed(2)),
                afterBalance: mongoose.Types.Decimal128.fromString((currentBalance - amount).toFixed(2)),
                status: WITHDRAWAL_STATUS.SUCCESS,
            },
            session
        );

        // Step 9 - Save Idempotency Key

        await idempotencyRepository.createKey(
            {
                key: idempotencyKey,
                userId,
                endpoint: "/withdrawals",
                response: {
                    success: true,
                    referenceId,
                    withdrawalId: withdrawal._id,
                },
                statusCode: 200,
            },
            session
        );

        // Step 10 - Commit Transaction

        await session.commitTransaction();
        session.endSession();
        return {
            success: true,
            message: "Withdrawal processed successfully.",
            data: {
                referenceId,
                withdrawalId: withdrawal._id,
            },
        };
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

module.exports = {
    withdraw,
};
       