const userSchema = new mongoos.Schema(
  {
    fullname: { type: String, required },
    email: { type: String, unique: true, required },
    password: { type: String, required },
  },
  { timestamps: true },
);

const userModel = mongoos.model("user", userSchema);

module.exports = {
  userModel,
};
