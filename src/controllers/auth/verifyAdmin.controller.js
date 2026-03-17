const jwt = require("jsonwebtoken");
const Admin = require("../../models/admin.model");
const logger = require("../../config/logger");

const verifyAdmin = async (req, res) => {
    try {
        const token = req.cookies.token;
        
        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const admin = await Admin.findById(decoded.id).select('role');
        
        if (!admin) {
            return res.status(401).json({ message: "Admin not found" });
        }

        logger.info(`Admin verified: ${admin.role} - ${decoded.id}`);
        return res.status(200).json({ 
            message: "Admin verified successfully",
            role: admin.role 
        });

    } catch (error) {
        logger.error("Verify admin error:", error);
        return res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = verifyAdmin;
