const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const mainRouter = require("./routes/index");
const { DEFAULT, BAD_REQUEST, CONFLICT } = require("./utils/errors");

const app = express();
const { PORT = 3001 } = process.env;

mongoose
  .connect("mongodb://127.0.0.1:27017/wtwr_db")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch(console.error);

app.use(express.json());
app.use(cors());

app.use("/", mainRouter);

app.use((err, req, res, next) => {
  console.error("Global Error Catcher:", err);

  let statusCode = err.statusCode || DEFAULT;
  let message = "An error has occurred on the server.";

  if (err.code === 11000) {
    statusCode = CONFLICT;
    message = "This email is already registered.";
  } else if (err.name === "ValidationError") {
    statusCode = BAD_REQUEST;
    message = "Invalid data passed to the methods.";
  } else if (statusCode !== DEFAULT && err.message) {
    message = err.message;
  }

  res.status(statusCode).send({ message });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
