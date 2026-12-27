require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const mainRouter = require("./routes/index");
const { DEFAULT, BAD_REQUEST, NOT_FOUND, CONFLICT } = require("./utils/errors");
const { requestLogger, errorLogger } = require("./middlewares/logger");

const app = express();
const { PORT = 3001, MONGO_URL = "mongodb://127.0.0.1:27017/wtwr_db" } =
  process.env;

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error(err);
  });

app.use(express.json());
app.use(cors());

app.use(requestLogger);

// Temporary crash test for PM2 verification (remove after review)
app.get("/crash-test", () => {
  setTimeout(() => {
    throw new Error("Server will crash now");
  }, 0);
});

app.use("/", mainRouter);

app.use(errorLogger);

app.use((err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || DEFAULT;
  let message = "An error has occurred on the server.";

  if (err.code === 11000) {
    statusCode = CONFLICT;
    message = "This email is already registered.";
  } else if (err.name === "ValidationError" || err.name === "CastError") {
    statusCode = BAD_REQUEST;
    message = "Invalid data passed to the methods.";
  } else if (err.name === "DocumentNotFoundError") {
    statusCode = NOT_FOUND;
    message = "Requested resource not found.";
  } else if (statusCode !== DEFAULT && err.message) {
    message = err.message;
  }

  res.status(statusCode).send({ message });
});

app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
