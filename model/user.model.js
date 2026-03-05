const userSchema = new mongoos.Schema(
  {
    fullname: { type: String },
    email: { type: String },
    password: { type: String },
  },
  { timestamps: true },
);

const userModel = mongoos.model("user", userSchema);

module.exports = {
  userModel,
};
