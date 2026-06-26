const mongoose = require("mongoose");
const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected");
    } catch (error) {
        console.error("DB Failed - ", error.message);
        process.exit(1);
    }
};
module.exports = connectDatabase;