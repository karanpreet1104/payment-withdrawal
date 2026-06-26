const { body } = require("express-validator");
module.exports = [
    body("userId")
        .notEmpty()
        .withMessage("User ID is required"),

    body("amount")
        .isFloat({ gt: 0 })
        .withMessage("Amount must be greater than 0"),

    body("destination")
        .trim()
        .notEmpty()
        .withMessage("Destination is required"),
];