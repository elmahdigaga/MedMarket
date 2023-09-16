const { expressjwt } = require("express-jwt");

const requireLogin = expressjwt({
    secret: process.env.JWT_SECRET,
    algorithms: ["HS256"],
    userProperty: "auth",
});

module.exports = { requireLogin };
