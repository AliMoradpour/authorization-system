const { userModel } = require("../model/user.model");

async function register(req, res, next) {
  try {
    const { fullname, email, password } = req.body;

    const user = await userModel.create({
      fullname,
      email,
      password,
    });

    res.send("register system Page");
  } catch (error) {
    next(error);
  }
}

function login(req, res, next) {
  res.send("Login Page");
}

module.exports = {
  login,
  register,
};
