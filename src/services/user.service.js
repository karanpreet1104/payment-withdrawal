const userRepository = require("../repositories/user.repository");
const walletRepository = require("../repositories/wallet.repository");
const ApiError = require("../utils/ApiError");
const createUser = async (payload) => {
    const existingUser = await userRepository.findByEmail(payload.email);
    if (existingUser) {
        throw new ApiError(409, "User already exists");
    }
    const user = await userRepository.createUser(payload);
    await walletRepository.createWallet({
        userId: user._id,
    });
    return user;
};

module.exports = {
    createUser,
};