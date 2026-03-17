const Registration = require("../../models/registration.model");

const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(409).json({ message: "Kindly Provide the ID" });
    }
    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({ message: "Registration Does not Exist" });
    }
    if (req.admin.role !== "master") {
      return res.status(403).json({ message: "Access denied" });
    }
    await Registration.findByIdAndDelete(id);
    return res.status(200).json({ message: "Registration Deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = deleteRegistration;
