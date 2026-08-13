const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();

const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");

// Controllers
const authCtrl = require("./controllers/authCtrl");

// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000";

// MongoDB
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));

// EJS
app.set("view engine", "ejs");

// Public app
app.use(express.static("public"));

app.get("/auth/sign-up", authCtrl.signup);
app.post("/auth/sign-up", authCtrl.register);

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});