const { param } = require("express-validator");
module.exports = [
    param("userId")
        .notEmpty()
        .withMessage("User ID is required"),
];