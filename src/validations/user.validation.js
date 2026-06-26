const { body } = require("express-validator");
module.exports = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),
    body("email")
        .isEmail()
        .withMessage("Valid email is required"),
];