// for 404 pages
function notFoundError(req, res, next) {
  res.send({
    statusCode: 404,
    message: "NotFound Page!",
  });
}

// for error handling
function errorHandler(err, req, res, next) {
  const status = err?.status ?? err?.statusCode ?? 500;
  res.send({
    statusCode: status,
    message: err?.message ?? "InternalServerError",
  });
}

module.exports = {
  notFoundError,
  errorHandler,
};
