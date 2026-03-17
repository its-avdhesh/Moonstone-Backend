const Admin = require("../../models/admin.model");
const bcrypt = require("bcrypt");

const testAuth = async (req, res) => {
  try {
    console.log("=== Testing Auth ===");
    
    // Test 1: Check if we can find admin
    const admin = await Admin.findOne({ email: "master@moonstone.com" });
    console.log("Admin found:", !!admin);
    
    if (admin) {
      console.log("Admin role:", admin.role);
      console.log("Admin password hash exists:", !!admin.passwordHash);
      
      // Test 2: Check password comparison
      const isMatch = await bcrypt.compare("admin123", admin.passwordHash);
      console.log("Password comparison result:", isMatch);
    }
    
    res.json({
      message: "Auth test completed",
      adminFound: !!admin,
      passwordMatch: admin ? await bcrypt.compare("admin123", admin.passwordHash) : false
    });
    
  } catch (error) {
    console.error("Test auth error:", error);
    res.status(500).json({
      message: "Test failed",
      error: error.message
    });
  }
};

module.exports = testAuth;
