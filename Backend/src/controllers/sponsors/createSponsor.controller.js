const Sponsor = require("../../models/sponsers.model");
const imagekit = require("../../services/storage.service");

const createSponsor = async (req, res) => {
  
  try {
    if (!req.file) {
    return res.status(400).json({ message: "Please provide a logo" });
  }
    const { name, url, tier } = req.body;
    const uploadResponse = await imagekit.upload({
      file: req.file.buffer,
      fileName: req.file.originalname,
      folder: "/sponsors",
    });
    const logoPath = uploadResponse.url;

    if (!name || !url || !logoPath || !tier) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }
    const sponsor = await Sponsor.create({ name, url, logoPath, tier });
    return res
      .status(201)
      .json({ message: "Sponsor created successfully", sponsor });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
module.exports = createSponsor;
