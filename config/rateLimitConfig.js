const { rateLimit } = require("express-rate-limit");

const customRateLimit = (limit, time) => {
  return rateLimit({
    limit: limit,
    windowMs: time,
    standardHeaders: true,
    message: "Too many requests! Please try again",
    legacyHeaders: false,
  });
};

module.exports = {
  customRateLimit,
};
