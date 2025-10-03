require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { corsOptions } = require("./config/corsConfig");
const { customRateLimit } = require("./config/rateLimitConfig");
const { ApiError, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(corsOptions());
app.use(customRateLimit(100, 15 * 100));
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
