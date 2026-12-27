const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../utils/config");
const { UNAUTHORIZED } = require("../utils/errors");

const createAuthError = () => {
  const err = new Error("Authorization required");
  err.statusCode = UNAUTHORIZED;
  return err;
};

const auth = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next(createAuthError());
  }

  const token = authorization.replace("Bearer ", "");
  let payload;

  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return next(createAuthError());
  }

  req.user = payload;
  return next();
};

module.exports = auth;
