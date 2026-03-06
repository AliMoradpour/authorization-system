const { userModel } = require("../model/user.model");
const {
  hashPassword,
  comparePassword,
  signToken,
} = require("../utils/auth.utils");

async function register(req, res, next) {
  try {
    const { fullname, email, password } = req.body;

    const user = await userModel.create({
      fullname,
      email,
      password: hashPassword(password),
    });

    res.send("register system Page");
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) throw { status: 404, message: "User Not Found!" };
    if (comparePassword(password, user.password)) {
      const token = signToken({ id: user._id, email: user.email });

      res.send({
        status: 200,
        message: "Login Successfully",
      });
    } else {
      throw { status: 401, message: "Email or Password is Incorrect!" };
    }
  } catch (error) {
    next(error.message);
  }
}

module.exports = {
  login,
  register,
};
