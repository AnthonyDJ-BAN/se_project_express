const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { JWT_SECRET } = require("../utils/config");
const {
  BAD_REQUEST,
  NOT_FOUND,
  UNAUTHORIZED,
  CONFLICT,
} = require("../utils/errors");

const createUser = (req, res, next) => {
  const { name, avatar, email, password } = req.body;

  if (!email || !password || !name || !avatar) {
    const err = new Error("Invalid data passed to the methods.");
    err.statusCode = BAD_REQUEST;
    return next(err);
  }

  return bcrypt
    .hash(password, 10)
    .then((hashedPassword) =>
      User.create({
        name,
        avatar,
        email,
        password: hashedPassword,
      })
    )
    .then((user) => {
      const userObj = user.toObject();
      delete userObj.password;
      return res.status(201).send(userObj);
    })
    .catch((err) => {
      if (err.code === 11000) {
        const conflictErr = new Error("This email is already registered.");
        conflictErr.statusCode = CONFLICT;
        return next(conflictErr);
      }
      if (err.name === "ValidationError") {
        const badReqErr = new Error("Invalid data passed to the methods.");
        badReqErr.statusCode = BAD_REQUEST;
        return next(badReqErr);
      }
      return next(err);
    });
};

const login = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const err = new Error("Email and password are required");
    err.statusCode = BAD_REQUEST;
    return next(err);
  }

  return User.findUserByCredentials(email, password)
    .then((user) => {
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, {
        expiresIn: "7d",
      });
      return res.send({ token });
    })
    .catch((err) => {
      if (err.message === "Incorrect email or password") {
        const authErr = new Error("Incorrect email or password");
        authErr.statusCode = UNAUTHORIZED;
        return next(authErr);
      }
      return next(err);
    });
};

const getCurrentUser = (req, res, next) => {
  const userId = req.user._id;

  return User.findById(userId)
    .orFail()
    .then((user) => res.send(user))
    .catch((err) => {
      if (err.name === "DocumentNotFoundError") {
        const notFoundErr = new Error("User not found");
        notFoundErr.statusCode = NOT_FOUND;
        return next(notFoundErr);
      }
      if (err.name === "CastError") {
        const castErr = new Error("Invalid ID format");
        castErr.statusCode = BAD_REQUEST;
        return next(castErr);
      }
      return next(err);
    });
};

const updateUserProfile = (req, res, next) => {
  const { name, avatar } = req.body;
  const userId = req.user._id;

  return User.findByIdAndUpdate(
    userId,
    { name, avatar },
    { new: true, runValidators: true }
  )
    .orFail()
    .then((user) => res.send(user))
    .catch((err) => {
      if (err.name === "ValidationError" || err.name === "CastError") {
        const badReqErr = new Error("Invalid data passed to the methods");
        badReqErr.statusCode = BAD_REQUEST;
        return next(badReqErr);
      }
      if (err.name === "DocumentNotFoundError") {
        const notFoundErr = new Error("User not found");
        notFoundErr.statusCode = NOT_FOUND;
        return next(notFoundErr);
      }
      return next(err);
    });
};

module.exports = {
  createUser,
  login,
  getCurrentUser,
  updateUserProfile,
};
