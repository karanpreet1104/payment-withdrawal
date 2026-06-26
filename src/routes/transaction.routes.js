const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/transaction.controller");
const validate = require("../middlewares/validate");
const transactionValidation = require("../validations/transaction.validation");

router.get(
    "/:userId",
    transactionValidation,
    validate,
    transactionController.getTransactions
);

module.exports = router;