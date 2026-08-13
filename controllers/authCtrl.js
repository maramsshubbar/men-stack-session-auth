const User = require("../models/user");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
  res.render("auth/sign-up.ejs");
};

const SALT_ROUNDS = 10;

const register = async (req, res) => {
  try {
    const userInDatabase = await User.findOne({
      username: req.body.username,
    });

    if (userInDatabase) {
      return res.send("Invalid Input");
    }

    if (req.body.password !== req.body.confirmPassword) {
      return res.send("Invalid");
    }

    const hashPassword = bcrypt.hashSync(
      req.body.password,
      SALT_ROUNDS
    );

    req.body.password = hashPassword;

    const user = await User.create(req.body);

    console.log(user);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.send("Something went wrong");
  }
};

module.exports = {
  signup,
  register,
};