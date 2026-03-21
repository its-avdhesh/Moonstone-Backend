const rateLimit = require("express-rate-limit")

const registrationLimiter = rateLimit({
    windowMs: 30 * 60 * 1000,
    max: 3,
    message: "Too many registration attempts, please try again after 30 minutes",
    standardHeaders: true,
    legacyHeaders: false
})


module.exports = { registrationLimiter }
