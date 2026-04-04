const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: { type: String, require },
    email: { type: String, unique: true, require },
    password: { type: String, require },
  },
  { timestamps: true },
);

const userModel = mongoose.model("user", userSchema);

module.exports = {
  userModel,
};
