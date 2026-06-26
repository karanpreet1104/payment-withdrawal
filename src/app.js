const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const routes = require("./routes");
const rateLimiter = require("./middlewares/rateLimiter");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());

app.use(rateLimiter);

// Health Check Endpoint
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Check Payment Withdrawal API YEEH!!",
    });
});

// API Routes
app.use("/api", routes);

// Error Handler
app.use(errorHandler);

module.exports = app;