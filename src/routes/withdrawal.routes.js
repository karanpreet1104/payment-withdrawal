const express = require("express");
const router = express.Router();
const withdrawalController = require("../controllers/withdrawal.controller");
const validate = require("../middlewares/validate");
const withdrawalValidation = require("../validations/withdrawal.validation");
const idempotency = require("../middlewares/idempotency");

router.post(
    "/",
    idempotency,
    withdrawalValidation,
    validate,
    withdrawalController.withdraw
);

module.exports = router;