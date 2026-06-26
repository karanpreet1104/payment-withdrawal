const User = require("../models/User");
const createUser = (data) => User.create(data);
const findById = (userId, session = null) =>
    User.findById(userId).session(session);
const findByEmail = (email, session = null) =>
    User.findOne({ email }).session(session);

module.exports = {
    createUser,
    findById,
    findByEmail,
};