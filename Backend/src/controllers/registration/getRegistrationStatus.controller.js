const Registration = require("../../models/registration.model");

const getRegistrationStatus = async (req, res) => {
  try {
    const { email, registrationId } = req.query;
    if (!email && !registrationId) {
      return res
        .status(400)
        .json({ message: "Please provide email or registrationId" });
    }
    const query = email ? { studentEmail: email } : { registrationId };
    const registration = await Registration.findOne({ registrationId }).lean();
    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    return res
      .status(200)
      .json({ message: "Registration status", registration });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
module.exports = getRegistrationStatus;
