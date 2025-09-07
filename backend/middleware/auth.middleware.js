const jwt = require("jsonwebtoken");
const config = require("../config/auth.config");
const User = require("../models/user.model");

const verifyToken = (req, res, next) => {
  const token = req.headers["x-access-token"];
  if (!token) {
    return res.status(403).send({ message: "No token provided!" });
  }

  jwt.verify(token, config.secret, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: "Unauthorized!" });
    }
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  });
};

const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId);
    if (user && user.role === "system_admin") {
      next();
    } else {
      res.status(403).send({ message: "Require Admin Role!" });
    }
  } catch (error) {
    res.status(500).send({ message: "Something went wrong" });
  }
};

const isStoreOwner = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId);
    if (user && user.role === "store_owner") {
      next();
    } else {
      res.status(403).send({ message: "Require Store Owner Role!" });
    }
  } catch (error) {
    res.status(500).send({ message: "Something went wrong" });
  }
};

const isUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.userId);
    if (user && user.role === "normal_user") {
      next();
    } else {
      res.status(403).send({ message: "Require Normal User Role!" });
    }
  } catch (error) {
    res.status(500).send({ message: "Something went wrong" });
  }
};

module.exports = {
  verifyToken,
  isAdmin,
  isStoreOwner,
  isUser,
};