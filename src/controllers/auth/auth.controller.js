const Admin = require("../../models/admin.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const logger = require("../../config/logger");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    logger.info(`Login attempt for email: ${email}`);

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide all credentials"
      });
    }

    const admin = await Admin.findOne({ email }).populate("clubId", "name");

    if (!admin) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    const isPasswordTrue = await bcrypt.compare(
      password,
      admin.passwordHash
    );

    if (!isPasswordTrue) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role, clubId: admin.clubId },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000
    });

    logger.info(`Admin ${email} logged in successfully`);
    return res.status(200).json({
      message: "Welcome Admin",
      role: admin.role,
      club: admin.clubId ? admin.clubId.name : null,
      token
    });
  } catch (error) {
    logger.error("Login error:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
};

module.exports = login;
