const { JWT_SECRET_KEY = "super-strong-secret-key" } = process.env;

module.exports = {
  JWT_SECRET_KEY,
};
