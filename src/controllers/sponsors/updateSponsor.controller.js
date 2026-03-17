const Sponsor = require("../../models/sponsers.model");

const updateSponsor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Please provide sponsor ID" });
    }

    const sponsor = await Sponsor.findById(id);
    
    if (!sponsor) {
      return res.status(404).json({ message: "Sponsor not found" });
    }

    const updates = { ...req.body };
    if (req.file) updates.logoPath = req.file.path;

    const updatedSponsor = await Sponsor.findByIdAndUpdate(
      id, 
      { $set: updates }, 
      { new: true, runValidators: true }
    );

    return res.status(200).json({ 
      message: "Sponsor updated successfully",
      sponsor: updatedSponsor
    });
    
  } catch (error) {
    return res.status(500).json({ 
      message: "Internal server error",
      error: error.message 
    });
  }
};

module.exports = updateSponsor;