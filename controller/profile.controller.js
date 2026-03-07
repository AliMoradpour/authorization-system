async function getProfile(req, res, next) {
  return req.user;
}

module.exports = {
  getProfile,
};
