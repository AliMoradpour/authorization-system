const express = require("express");
const { default: mongoose } = required("mongoose");

const { notFoundError, errorHandler } = require("./utils/error-handling");
const { AllRouters } = require("./routes/index.routes");

const app = express();
mongoose
  .connect("mongodb://localhost:27017/authorization", {})
  .then(() => {
    console.log("connected to MongoDB");
  })
  .catch((err) => console.log(err.message));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(AllRouters);

app.use(notFoundError);
app.use(errorHandler);

app.listen(3000, "Server Runs at http://localhost:3000");
