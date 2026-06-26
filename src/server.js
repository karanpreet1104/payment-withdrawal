require("dotenv").config();
const app = require("./app");
const connectDatabase = require("./config/database");
const logger = require("./config/logger");
const PORT = process.env.PORT || 8000;
const startServer = async () => {
    await connectDatabase();
    app.listen(PORT, () => {
        logger.info(`Server is running on port Number : ${PORT}`);
    });
};
startServer();