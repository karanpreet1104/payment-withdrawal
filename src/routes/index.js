const express = require("express");
const router = express.Router();

router.use("/users", require("./user.routes"));
router.use("/wallet", require("./wallet.routes"));
router.use("/withdrawals", require("./withdrawal.routes"));
router.use("/transactions", require("./transaction.routes"));

module.exports = router;