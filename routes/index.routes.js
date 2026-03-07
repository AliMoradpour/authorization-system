const { Router } = require("express");
const { AuthRouters } = require("./auth.routes");
const { ProfileRouter } = require("./profile.routes");
const { checkAuth } = require("../middleware/check-auth");

const router = Router();
router.use("/auth", AuthRouters);
router.use("/user", checkAuth, ProfileRouter);

module.exports = {
  AllRouters: router,
};
