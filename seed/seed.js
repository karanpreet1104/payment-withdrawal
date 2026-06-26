require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../src/models/User");
const Wallet = require("../src/models/Wallet");
(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await User.create({
        name: "Karanpreet",
        email: "karan@gmail.com",
    });
    await Wallet.create({
        userId: user._id,
        balance: mongoose.Types.Decimal128.fromString("10000.00"),
    });
    console.log("Completed Seed");
    process.exit();
})();