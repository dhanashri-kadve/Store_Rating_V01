const db = require("../config/db.config");
const User = db.User;
const Store = db.Store;
const Rating = db.Rating;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config/auth.config");

exports.signup = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const user = await User.create({
      name,
      email,
      password: bcrypt.hashSync(password, 8),
      address,
      role,
    });

    res.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    console.log(error); // Log the error for debugging purposes
    if (error.name === "SequelizeValidationError") {
      const messages = error.errors.map((err) => err.message);
      return res.status(400).json({ message: messages.join(", ") });
    } else if (error.name === "SequelizeUniqueConstraintError") {
      // Handle the case where the email already exists
      return res.status(409).json({ message: "Email already exists." });
    }
    res.status(500).json({ message: "An unexpected error occurred." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) {
      return res.status(401).json({ message: "Invalid password." });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      config.secret,
      { expiresIn: 86400 } // 24 hours
    );

    res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      accessToken: token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ["password"] } });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAdminDashboardData = async (req, res) => {
  try {
    const userCount = await User.count();
    const storeCount = await Store.count();
    const ratingCount = await Rating.count();
    const stores = await Store.findAll();
    const users = await User.findAll({ attributes: { exclude: ["password"] } });

    res.status(200).json({
      userCount,
      storeCount,
      ratingCount,
      stores,
      users
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStoreOwnerDashboardData = async (req, res) => {
  try {
    const ownerId = req.userId;
    const store = await Store.findOne({ where: { ownerId } });

    if (!store) {
      return res.status(404).json({ message: "Store not found for this user." });
    }

    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User, attributes: ["name", "email"] }],
    });

    res.status(200).json({ store, ratings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
