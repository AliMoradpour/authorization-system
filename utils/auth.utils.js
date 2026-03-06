const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require("jsonwebtoken");

// SECRET KEY
const secret = "9284rjwfjr28998nx2d8u298irqej";

function hashPassword(password) {
  const salt = genSaltSync(10);
  return hashSync(password, salt);
}

function comparePassword(password, hashed) {
  return compareSync(password, hashed);
}

function signToken(payload) {
  return jwt.sign(payload, secret);
}

function verifyToken(token) {
  return jwt.sign(token, secret);
}

module.exports = {
  hashPassword,
  comparePassword,
  signToken,
  verifyToken
};
