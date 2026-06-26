const IdempotencyKey = require("../models/IdempotencyKey");
const findKey = (key, session = null) =>
    IdempotencyKey.findOne({ key }).session(session);
const createKey = (data, session) =>
    IdempotencyKey.create([data], { session });

module.exports = {
    findKey,
    createKey,
};