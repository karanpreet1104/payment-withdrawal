const { randomUUID } = require("crypto");

module.exports = () => {
    return `TXN-${Date.now()}-${randomUUID().slice(0, 8).toUpperCase()}`;
};